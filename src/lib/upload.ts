import crypto from "crypto";

/**
 * 七牛云图片上传
 * 流程：服务端生成 upload token → 直传到七牛 → 返回公开 URL
 */

function generateUploadToken(): string {
  const accessKey = process.env.QINIU_ACCESS_KEY;
  const secretKey = process.env.QINIU_SECRET_KEY;
  const bucket = process.env.QINIU_BUCKET;

  if (!accessKey || !secretKey || !bucket) {
    throw new Error(
      "七牛云配置缺失，请在 .env.local 中设置 QINIU_ACCESS_KEY、QINIU_SECRET_KEY、QINIU_BUCKET"
    );
  }

  // 上传策略：有效期 1 小时，限制文件大小 10MB
  const putPolicy = JSON.stringify({
    scope: bucket,
    deadline: Math.floor(Date.now() / 1000) + 3600,
    fsizeLimit: 10 * 1024 * 1024,
  });

  const encodedPolicy = base64UrlSafe(Buffer.from(putPolicy).toString("base64"));
  const sign = crypto
    .createHmac("sha1", secretKey)
    .update(encodedPolicy)
    .digest("base64");
  const encodedSign = base64UrlSafe(sign);

  return `${accessKey}:${encodedSign}:${encodedPolicy}`;
}

function base64UrlSafe(base64: string): string {
  return base64.replace(/\+/g, "-").replace(/\//g, "_");
}

function generateKey(filename: string): string {
  const ext = filename.split(".").pop() || "jpg";
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `portfolio/${timestamp}-${random}.${ext}`;
}

export async function uploadImage(file: File): Promise<string> {
  const domain = process.env.QINIU_DOMAIN;
  if (!domain) {
    throw new Error("七牛云配置缺失，请在 .env.local 中设置 QINIU_DOMAIN");
  }

  const token = generateUploadToken();
  const key = generateKey(file.name);

  const formData = new FormData();
  formData.append("file", file);
  formData.append("token", token);
  formData.append("key", key);

  // 七牛华东区域上传地址，其他区域见下方注释
  // 华东: up-z0.qiniup.com  华北: up-z1.qiniup.com
  // 华南: up-z2.qiniup.com  北美: up-na0.qiniup.com
  // 东南亚: up-as0.qiniup.com
  const uploadUrl = process.env.QINIU_UPLOAD_URL || "https://up-z0.qiniup.com";

  const res = await fetch(uploadUrl, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`上传失败: ${err}`);
  }

  // 返回公开访问 URL
  return `${domain}/${key}`;
}
