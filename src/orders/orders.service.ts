import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Order } from './entities/order.entity';
import { Model } from 'mongoose';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<Order>,
  ) {}
  
  async create(createOrderDto: CreateOrderDto) {
  const { items, ...rest } = createOrderDto;

  const totalPrice = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const order = await this.orderModel.create({
    ...rest,
    items,
    totalPrice,
  });

  return order;
}



  async findAll() {
  const orders = await this.orderModel
    .find()
    .populate('userId', 'name')        
    .populate('restaurantId', 'name')  
    .lean();

  return orders.map(order => ({
    user:(order.userId as any).name,
    restaurant: (order.restaurantId as any)?.name,
    totalPrice: order.totalPrice,
    status: order.status,
  }));
}

  

  // findOne(id: number) {
  //   return `This action returns a #${id} order`;
  // }


  async update(id: string, updateOrderDto: UpdateOrderDto) {
  const updatedOrder = await this.orderModel.findByIdAndUpdate(
    id,
    updateOrderDto,
    {
      returnDocument: 'after',
      runValidators: true, 
    },
  );

  if (!updatedOrder) {
    throw new NotFoundException(`Order with ID ${id} not found`);
  }

  return updatedOrder;
}

  async remove(id: string) {
    const order = await this.orderModel.findByIdAndDelete(id);
    if (!order) {
      throw new NotFoundException('order topilmadi');
    }
    return `This action removes a #${id} order`;
  }
}
