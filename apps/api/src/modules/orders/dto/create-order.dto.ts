import { OrderSource, PaymentMode } from "@prisma/client";
import { Type } from "class-transformer";
import {
  Allow,
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from "class-validator";

export class CreateOrderLineDto {
  @IsString()
  @IsNotEmpty()
  itemId!: string;

  @IsString()
  @IsNotEmpty()
  itemSizeId!: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  choiceOptionIds?: string[];

  /** Defaults to 1. */
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  quantity?: number;

  // Client-sent prices are accepted so the request is not rejected, but they are
  // never read: prices come from the database (R14, A.4).
  @Allow() price?: unknown;
  @Allow() unitPrice?: unknown;
  @Allow() unitPricePaise?: unknown;
}

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  outletId!: string;

  @IsEnum(OrderSource)
  source!: OrderSource;

  /** Guest's first name, shown on the bar card and pickup screen. */
  @IsString()
  @Matches(/\S/, { message: "guestName must not be blank" })
  @MaxLength(40)
  guestName!: string;

  /** Required for table-QR orders. */
  @IsOptional()
  @IsString()
  @MaxLength(10)
  tableNumber?: string;

  /** When given, the order is recorded as paid now. */
  @IsOptional()
  @IsEnum(PaymentMode)
  paymentMode?: PaymentMode;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(50)
  @ValidateNested({ each: true })
  @Type(() => CreateOrderLineDto)
  lines!: CreateOrderLineDto[];

  // Ignored: totals are worked out on the server (R14, A.4).
  @Allow() total?: unknown;
  @Allow() totalPaise?: unknown;
  @Allow() subtotal?: unknown;
  @Allow() subtotalPaise?: unknown;
}
