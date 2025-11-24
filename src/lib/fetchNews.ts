import { okAsync, ResultAsync, errAsync, Result, err, ok } from "neverthrow";
import { z, ZodType } from "zod";

export function fetchNews(
  url: string,
  options?: RequestInit,
): ResultAsync<Response, FetchError<Error>> {
  return ResultAsync.fromPromise(
    fetch(url, options),
    (error): FetchError<Error> => ({
      type: "network",
      error: new Error("network error"),
    }),
  );
}

export const parseResponse = <ResponseSchema extends ZodType>(
  schema: ResponseSchema,
): ((
  data: unknown,
) => Result<z.infer<ResponseSchema>, ParseError<z.infer<ResponseSchema>>>) => {
  return (data: unknown) => {
    const result = schema.safeParse(data);

    if (result.success) {
      return ok(result.data);
    } else {
      return err({
        type: "zod",
        error: result.error,
      });
    }
  };
};

type Routes = "articles" | "blogs";

interface FetchError<T> {
  type: "zod" | "http" | "network";
  error: T;
}

interface ParseError<E> extends FetchError<z.ZodError<E>> {}
