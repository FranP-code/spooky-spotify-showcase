import { getLocale, getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const locale = await getLocale();
  console.log(locale);

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
