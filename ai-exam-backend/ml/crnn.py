import torch
import torch.nn as nn
import torch.nn.functional as F


class ConvBlock(nn.Module):
    def __init__(self, in_channels: int, out_channels: int, kernel_size: int, stride: int, padding: int, use_pool: bool = True):
        super().__init__()
        self.conv = nn.Conv2d(in_channels, out_channels, kernel_size, stride, padding)
        self.bn = nn.BatchNorm2d(out_channels)
        self.relu = nn.ReLU(inplace=True)
        self.pool = nn.MaxPool2d(kernel_size=(2, 2), stride=(2, 2)) if use_pool else nn.Identity()

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        x = self.conv(x)
        x = self.bn(x)
        x = self.relu(x)
        x = self.pool(x)
        return x


class CRNN(nn.Module):
    """
    A minimal CRNN architecture suitable for text recognition on line images.
    Input shape: (N, 1 or 3, H, W)
    Output: (T, N, num_classes) — logits per time-step ready for CTC loss / decoding
    """

    def __init__(self, num_classes: int, in_channels: int = 1, hidden_size: int = 256):
        super().__init__()

        # CNN feature extractor
        self.cnn = nn.Sequential(
            ConvBlock(in_channels, 64, kernel_size=3, stride=1, padding=1),   # H/2, W/2
            ConvBlock(64, 128, kernel_size=3, stride=1, padding=1),           # H/4, W/4
            ConvBlock(128, 256, kernel_size=3, stride=1, padding=1, use_pool=False),
            nn.MaxPool2d((2, 2), (2, 1), (0, 1)),                            # reduce H, keep W almost
            ConvBlock(256, 256, kernel_size=3, stride=1, padding=1, use_pool=False),
            ConvBlock(256, 512, kernel_size=3, stride=1, padding=1, use_pool=False),
            nn.MaxPool2d((2, 2), (2, 1), (0, 1)),
            ConvBlock(512, 512, kernel_size=2, stride=1, padding=0, use_pool=False),
        )

        # BiLSTM sequence modeler
        self.rnn = nn.LSTM(input_size=512, hidden_size=hidden_size, num_layers=2, bidirectional=True)
        self.fc = nn.Linear(hidden_size * 2, num_classes)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x: (N, C, H, W)
        feats = self.cnn(x)  # (N, 512, H', W')
        b, c, h, w = feats.size()
        assert h == 1 or h == 2, "Expect height reduced to ~1-2; please normalize input height accordingly."
        feats = feats.squeeze(2)  # (N, 512, W') — remove height
        feats = feats.permute(2, 0, 1)  # (T=W', N, 512)
        seq, _ = self.rnn(feats)  # (T, N, 2*hidden)
        logits = self.fc(seq)  # (T, N, num_classes)
        return logits


@torch.no_grad()
def infer_logits(model: CRNN, image_tensor: torch.Tensor) -> torch.Tensor:
    """
    Minimal inference helper.
    - image_tensor: (1, C, H, W), pixel range [0,1], pre-resized to proper height.
    Returns time-step logits (T, 1, num_classes).
    """
    model.eval()
    logits = model(image_tensor)
    return logits


def _demo():
    # Example usage with dummy input (grayscale, H=32, W=128)
    num_classes = 38  # e.g., digits + lowercase + blank etc. Adjust as needed.
    model = CRNN(num_classes=num_classes, in_channels=1, hidden_size=128)
    dummy = torch.randn(1, 1, 32, 128)
    out = model(dummy)
    print("Output shape (T, N, C):", tuple(out.shape))


if __name__ == "__main__":
    _demo()


