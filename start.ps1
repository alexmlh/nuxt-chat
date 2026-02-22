# Use the correct Node version for this project
nvm use 22.14.0

# Make sure Corepack and pnpm are active for this Node version
corepack enable
corepack prepare pnpm@latest --activate

# Install dependencies if needed
pnpm install

# Start Nuxt dev server
pnpm dev