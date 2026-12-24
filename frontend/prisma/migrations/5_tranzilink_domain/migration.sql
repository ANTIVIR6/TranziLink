-- CreateTable
CREATE TABLE "ForwarderProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "tagline" TEXT,
    "description" TEXT,
    "country" TEXT NOT NULL DEFAULT 'MR',
    "city" TEXT NOT NULL,
    "address" TEXT,
    "portHub" TEXT,
    "phone" TEXT,
    "whatsapp" TEXT,
    "email" TEXT,
    "logoUrl" TEXT,
    "coverUrl" TEXT,
    "registryNumber" TEXT,
    "customsLicense" TEXT,
    "plan" TEXT NOT NULL DEFAULT 'BASIC',
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "verifiedAt" TIMESTAMP(3),
    "rejectionReason" TEXT,
    "responseTimeMinutes" INTEGER NOT NULL DEFAULT 60,
    "ratingAvg" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ratingCount" INTEGER NOT NULL DEFAULT 0,
    "viewsCount" INTEGER NOT NULL DEFAULT 0,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "servicesIncluded" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ForwarderProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ForwarderRoute" (
    "id" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "originCountry" TEXT NOT NULL,
    "originCity" TEXT NOT NULL,
    "destinationCountry" TEXT NOT NULL,
    "destinationCity" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "priceAmount" INTEGER NOT NULL DEFAULT 0,
    "priceUnit" TEXT NOT NULL DEFAULT 'CBM',
    "currency" TEXT NOT NULL DEFAULT 'MRU',
    "minPriceAmount" INTEGER,
    "transitDaysMin" INTEGER NOT NULL DEFAULT 3,
    "transitDaysMax" INTEGER NOT NULL DEFAULT 7,
    "customsIncluded" BOOLEAN NOT NULL DEFAULT false,
    "departureSchedule" TEXT,
    "badge" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ForwarderRoute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subscription" (
    "id" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "plan" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'MRU',
    "paymentProvider" TEXT NOT NULL DEFAULT 'CARD_MRU',
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "currentPeriodStart" TIMESTAMP(3),
    "currentPeriodEnd" TIMESTAMP(3),
    "graceEndsAt" TIMESTAMP(3),
    "orderId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "QuoteRequest" (
    "id" TEXT NOT NULL,
    "merchantId" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "routeId" TEXT,
    "originCity" TEXT NOT NULL,
    "destinationCity" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "cargoType" TEXT NOT NULL,
    "weightKg" INTEGER,
    "volumeCbm" DOUBLE PRECISION,
    "desiredDelay" TEXT,
    "notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'SENT',
    "quotedAmount" INTEGER,
    "quotedCurrency" TEXT NOT NULL DEFAULT 'MRU',
    "quotedDays" INTEGER,
    "quotedNotes" TEXT,
    "quotedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QuoteRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Conversation" (
    "id" TEXT NOT NULL,
    "merchantId" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "quoteRequestId" TEXT,
    "lastMessageAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Conversation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Message" (
    "id" TEXT NOT NULL,
    "conversationId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "attachmentUrl" TEXT,
    "readAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Review" (
    "id" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "merchantId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT NOT NULL,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Favorite" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Favorite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Shipment" (
    "id" TEXT NOT NULL,
    "trackingCode" TEXT NOT NULL,
    "merchantId" TEXT NOT NULL,
    "forwarderId" TEXT NOT NULL,
    "quoteRequestId" TEXT,
    "originCity" TEXT NOT NULL,
    "destinationCity" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "cargoSummary" TEXT NOT NULL,
    "currentStatus" TEXT NOT NULL DEFAULT 'REGISTERED',
    "estimatedArrival" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Shipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ShipmentEvent" (
    "id" TEXT NOT NULL,
    "shipmentId" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "note" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ShipmentEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ForwarderProfile_userId_key" ON "ForwarderProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "ForwarderProfile_slug_key" ON "ForwarderProfile"("slug");

-- CreateIndex
CREATE INDEX "ForwarderProfile_status_featured_idx" ON "ForwarderProfile"("status", "featured");

-- CreateIndex
CREATE INDEX "ForwarderProfile_country_city_idx" ON "ForwarderProfile"("country", "city");

-- CreateIndex
CREATE INDEX "ForwarderProfile_plan_idx" ON "ForwarderProfile"("plan");

-- CreateIndex
CREATE INDEX "ForwarderRoute_originCity_destinationCity_mode_idx" ON "ForwarderRoute"("originCity", "destinationCity", "mode");

-- CreateIndex
CREATE INDEX "ForwarderRoute_forwarderId_isActive_idx" ON "ForwarderRoute"("forwarderId", "isActive");

-- CreateIndex
CREATE INDEX "Subscription_forwarderId_status_idx" ON "Subscription"("forwarderId", "status");

-- CreateIndex
CREATE INDEX "Subscription_currentPeriodEnd_idx" ON "Subscription"("currentPeriodEnd");

-- CreateIndex
CREATE INDEX "QuoteRequest_merchantId_createdAt_idx" ON "QuoteRequest"("merchantId", "createdAt");

-- CreateIndex
CREATE INDEX "QuoteRequest_forwarderId_status_idx" ON "QuoteRequest"("forwarderId", "status");

-- CreateIndex
CREATE INDEX "Conversation_lastMessageAt_idx" ON "Conversation"("lastMessageAt");

-- CreateIndex
CREATE UNIQUE INDEX "Conversation_merchantId_forwarderId_key" ON "Conversation"("merchantId", "forwarderId");

-- CreateIndex
CREATE INDEX "Message_conversationId_createdAt_idx" ON "Message"("conversationId", "createdAt");

-- CreateIndex
CREATE INDEX "Review_forwarderId_createdAt_idx" ON "Review"("forwarderId", "createdAt");

-- CreateIndex
CREATE INDEX "Favorite_userId_idx" ON "Favorite"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Favorite_userId_forwarderId_key" ON "Favorite"("userId", "forwarderId");

-- CreateIndex
CREATE UNIQUE INDEX "Shipment_trackingCode_key" ON "Shipment"("trackingCode");

-- CreateIndex
CREATE INDEX "Shipment_merchantId_createdAt_idx" ON "Shipment"("merchantId", "createdAt");

-- CreateIndex
CREATE INDEX "Shipment_forwarderId_currentStatus_idx" ON "Shipment"("forwarderId", "currentStatus");

-- CreateIndex
CREATE INDEX "ShipmentEvent_shipmentId_occurredAt_idx" ON "ShipmentEvent"("shipmentId", "occurredAt");

-- AddForeignKey
ALTER TABLE "ForwarderProfile" ADD CONSTRAINT "ForwarderProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForwarderRoute" ADD CONSTRAINT "ForwarderRoute_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuoteRequest" ADD CONSTRAINT "QuoteRequest_merchantId_fkey" FOREIGN KEY ("merchantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuoteRequest" ADD CONSTRAINT "QuoteRequest_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "QuoteRequest" ADD CONSTRAINT "QuoteRequest_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "ForwarderRoute"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conversation" ADD CONSTRAINT "Conversation_merchantId_fkey" FOREIGN KEY ("merchantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conversation" ADD CONSTRAINT "Conversation_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "Conversation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Review" ADD CONSTRAINT "Review_merchantId_fkey" FOREIGN KEY ("merchantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Favorite" ADD CONSTRAINT "Favorite_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Favorite" ADD CONSTRAINT "Favorite_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Shipment" ADD CONSTRAINT "Shipment_merchantId_fkey" FOREIGN KEY ("merchantId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Shipment" ADD CONSTRAINT "Shipment_forwarderId_fkey" FOREIGN KEY ("forwarderId") REFERENCES "ForwarderProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ShipmentEvent" ADD CONSTRAINT "ShipmentEvent_shipmentId_fkey" FOREIGN KEY ("shipmentId") REFERENCES "Shipment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

