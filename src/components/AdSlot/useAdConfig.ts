import {useEffect, useState} from 'react';

/** 广告配置接口。改地址只改这一处 */
const CONFIG_URL = 'https://www-api.nkmot.com/ads/config.json';

export type AdConfig = {
  enabled: boolean;
  /** 素材图片地址，http/https */
  image?: string;
  /** 点击跳转地址，http/https；缺省则图片不可点 */
  link?: string;
  /** 图片替代文本 */
  alt?: string;
};

/** 整个页面会话只请求一次，多个广告位与站内跳转共用结果 */
let pending: Promise<AdConfig | null> | undefined;

function loadConfig(): Promise<AdConfig | null> {
  pending ??= fetch(CONFIG_URL, {cache: 'no-store'})
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => (typeof data?.enabled === 'boolean' ? (data as AdConfig) : null))
    .catch(() => null);
  return pending;
}

/** 返回 null 表示接口失败、返回内容不合法或尚未加载完成，三种情况都不展示广告 */
export function useAdConfig(): AdConfig | null {
  const [config, setConfig] = useState<AdConfig | null>(null);

  useEffect(() => {
    let active = true;
    loadConfig().then((result) => {
      if (active) {
        setConfig(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return config;
}
