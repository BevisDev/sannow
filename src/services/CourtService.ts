import { useGET, usePOST } from "hooks/useAPI";

export function GetList(): Response {
  return usePOST();
}
