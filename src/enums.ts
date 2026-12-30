enum ServerResponseStatus {
    Success = 200,
    Error = 500
};

interface ServerResponse {
    result: ServerResponseStatus;
    data: string[];
};

function getServerResponse(): ServerResponse {
    return {
        result: ServerResponseStatus.Success,
        data: ["first item", "second item"]
    };
};

console.log(getServerResponse());