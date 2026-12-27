# Lingkungan render untuk template/ (Remotion + three.js + ffmpeg).
#
# Pakai:
#   docker build -t kartun-3d .
#   docker run --rm -it -v "$PWD/out:/app/out" kartun-3d \
#     npx remotion render src/index.tsx K1 out/K1.mp4 --concurrency=2
#
# REMOTION_GL=swangle dipakai di dalam container (tanpa GPU) supaya three.js
# bisa membuat WebGL context. Di mesin dengan GPU, override dengan REMOTION_GL=angle.
FROM node:20-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends \
      ffmpeg \
      ca-certificates \
      libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 \
      libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 \
      libgbm1 libasound2 libpango-1.0-0 libcairo2 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY template/ /app/
RUN npm ci

ENV REMOTION_GL=swangle
CMD ["bash"]
