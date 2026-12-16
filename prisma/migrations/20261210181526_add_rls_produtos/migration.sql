-- CreateTable
CREATE TABLE "Produto" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "size" INTEGER NOT NULL,
    "stock" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "cover" TEXT NOT NULL DEFAULT 'https://placehold.co/300x450?text=No+Cover',
    "userId" TEXT NOT NULL DEFAULT NULLIF(current_setting('app.current_user_id', true),''),

    CONSTRAINT "Produto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "Produto" ADD CONSTRAINT "Produto_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Ativa e força o RLS mesmo para o dono da tabela
ALTER TABLE "Produto" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Produto" FORCE ROW LEVEL SECURITY;

-- Política única cobrindo SELECT, INSERT, UPDATE e DELETE
CREATE POLICY "rls_produto_all" ON "Produto"
FOR ALL
USING ("userId" = NULLIF(current_setting('app.current_user_id', true), ''))
WITH CHECK ("userId" = NULLIF(current_setting('app.current_user_id', true), ''));