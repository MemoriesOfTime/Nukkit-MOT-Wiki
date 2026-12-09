import React, {type ReactNode} from 'react';
import Translate from '@docusaurus/Translate';

import styles from './styles.module.css';
import {useAdConfig} from './useAdConfig';

/** 只放行 http/https，避免接口返回 javascript: 之类的地址 */
function safeUrl(url: string | undefined): string | undefined {
  return url && /^https?:\/\//.test(url) ? url : undefined;
}

export default function AdSlot(): ReactNode {
  const config = useAdConfig();

  // 开关关闭、接口失败或仍在加载：整块不渲染，连标签和占位都不留
  if (!config?.enabled) {
    return null;
  }

  const image = safeUrl(config.image);
  if (!image) {
    return null;
  }

  const link = safeUrl(config.link);
  const picture = <img className={styles.creative} src={image} alt={config.alt ?? ''} />;

  return (
    <div className={styles.slot}>
      <span className={styles.label}>
        <Translate id="ad.label" description="Label shown above an advertisement slot">
          Advertisement
        </Translate>
      </span>
      <div className={styles.frame}>
        {link ? (
          <a href={link} target="_blank" rel="sponsored noopener noreferrer">
            {picture}
          </a>
        ) : (
          picture
        )}
      </div>
    </div>
  );
}
