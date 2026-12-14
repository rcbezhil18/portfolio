import { handleGatewayRequest, type GatewayEnv } from "./core";

const workerHandler = {
  async fetch(request: Request, env: GatewayEnv): Promise<Response> {
    return handleGatewayRequest(request, env);
  },
};

export default workerHandler;
