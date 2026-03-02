import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"

@Schema()
export class User {
  @Prop({ required: true })
    name: string

    @Prop()
    email: string

    @Prop()
    address: string

}
export const UserSchema = SchemaFactory.createForClass(User);
