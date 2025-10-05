from http import HTTPStatus
import dashscope
import json;

with open("./config.json", "r") as f:
    config = json.load(f);

dashscope.api_key = config["qwen_api"]["token"];

def call_with_prompt(prompt: str, **kwargs: dict):
    if "requireResponseFormat" in kwargs and kwargs["requireResponseFormat"] == True:
        attempts = 0;
        while attempts < 3:
            response = dashscope.Generation.call(
                model=dashscope.Generation.Models.qwen_max,
                prompt=prompt
            )
            
            if response.status_code == HTTPStatus.OK:
                try:
                    
                    response = json.loads(response["output"]["text"]);
                    for key in kwargs["responseFormat"]:
                        if key not in response:
                            raise KeyError;
                        if not isinstance(response[key], eval(kwargs["responseFormat"][key])):
                            raise TypeError;
                    return response;
                except:
                    attempts += 1;
                    continue;
            
            else:
                return {
                    "resultType": "HttpError",
                    "responseMessage": response.message
                }
        return {
            "resultType": "ResponseFormatError",
            "responseMessage": "三次重试仍无法达成要求的 JSON 响应格式"
        }
