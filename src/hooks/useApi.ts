import axios, { AxiosError, AxiosRequestConfig } from "axios";
import {
  ApplicationFormData,
  ApplicationJSON,
  ContentType,
} from "consts/consts";
import { useEffect, useState } from "react";

interface Request {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  body?: object | string | FormData;
}

interface Response<T = any> {
  data: T | null;
  error: HttpError | null;
  isLoading: boolean;
}

interface HttpError {
  code: number;
  message: string;
}

const useGET = (req: Request): Response => {
  req.method = "GET";
  return useAPI(req);
};

const usePOST = (req: Request): Response => {
  req.method = "POST";
  return useAPI(req);
};

const usePUT = (req: Request): Response => {
  req.method = "PUT";
  return useAPI(req);
};

const useDELETE = (req: Request): Response => {
  req.method = "PUT";
  return useAPI(req);
};

/**
 * React hook to fetch data with Axios.
 *
 * @param {Object} params
 * @param {string} params.url - API endpoint.
 * @param {"GET"|"POST"|"PUT"|"PATCH"|"DELETE"} params.method - HTTP method.
 * @param {Record<string, string>} [params.headers] - Optional headers.
 * @param {object|string|FormData} [params.body] - Request payload.
 *
 * @returns {{
 *   data: any,
 *   error: { code: number, message: string } | null,
 *   isLoading: boolean
 * }} Fetch result.
 */
const useAPI = <T = any>(req: Request): Response<T> => {
  const [response, setResponse] = useState<Response<T>>({
    data: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // build config
        const config: AxiosRequestConfig = {
          url: req.url,
          method: req.method,
          headers: buildHeaders(req),
          data: req.body,
          // timeout: toMilliseconds(AppConfig.apiTimeout, "seconds"),
        };

        const res = await axios(config);

        setResponse({
          data: res.data,
          error: null,
          isLoading: false,
        });
      } catch (error) {
        // catch error from axios
        if (axios.isAxiosError(error)) {
          const axiosError = error as AxiosError;

          // error request timeout
          if (axiosError.code === "ECONNABORTED") {
            return setResponse({
              data: null,
              error: { code: 408, message: axiosError.message },
              isLoading: false,
            });
          }

          // server error
          if (axiosError.response) {
            // cast if match format JSON response
            const serverError = axiosError.response.data as Response;

            if (serverError) {
              setResponse(serverError);
              return;
            }

            const msg =
              typeof axiosError.response?.data === "string"
                ? axiosError.response.data
                : JSON.stringify(axiosError.response?.data ?? "Unknown error");

            return setResponse({
              data: null,
              error: {
                code: axiosError.response?.status ?? 520,
                message: msg,
              },
              isLoading: false,
            });
          }
        }

        // catch other error
        if (error instanceof Error) {
          return setResponse({
            data: null,
            error: { code: 500, message: error.message },
            isLoading: false,
          });
        }

        // fallback unexpected
        return setResponse({
          data: null,
          error: { code: 520, message: "Unexpected error" },
          isLoading: false,
        });
      }
    };

    fetchData();
  }, [req]);

  return response;
};

function buildHeaders({ headers, body }: Request): Record<string, string> {
  const newHeaders = headers ?? {};

  const hasContentType = Object.keys(newHeaders).some(
    (k) => k.toLowerCase() === ContentType
  );

  if (hasContentType) {
    return newHeaders;
  }

  if (body instanceof FormData) {
    newHeaders[ContentType] = ApplicationFormData;
  } else {
    newHeaders[ContentType] = ApplicationJSON;
  }

  return newHeaders;
}

export default useAPI;

export { useGET, usePOST, usePUT, useDELETE };
