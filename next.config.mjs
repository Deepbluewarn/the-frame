/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',
    serverExternalPackages: ['pino', 'pino-pretty'],
    experimental: {
        // proxy.ts 를 지나는 요청 본문 한도. 기본 10MB 라 안 올리면 큰 업로드가 잘린다.
        proxyClientMaxBodySize: '300mb',
        serverActions: {
            bodySizeLimit: '300mb',  // TIFF/RAW 대응
        },
    },
    // ponytail: MinIO presigned URL은 임의 host + 쿼리 파라미터. Next.js <Image> 대신 <img>만 쓰므로 remotePatterns 불필요.
    images: {
        unoptimized: true,
    },
};

export default nextConfig;
