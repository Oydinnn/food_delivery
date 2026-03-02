import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema()
export class Restaurant {
    @Prop({ required: true })
    name: string

    @Prop({})
    address:string

    @Prop()
    category:string

    @Prop()
    rating:number
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);

