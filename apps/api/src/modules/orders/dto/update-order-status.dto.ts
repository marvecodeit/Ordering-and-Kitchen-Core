import { OrderStatus, PaymentMode } from "@prisma/client";
import { IsEnum, IsOptional } from "class-validator";

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus)
  status!: OrderStatus;

  /** Required when moving AWAITING_PAYMENT -> PLACED (payment recorded). */
  @IsOptional()
  @IsEnum(PaymentMode)
  paymentMode?: PaymentMode;
}
