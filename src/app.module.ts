import { Module } from '@nestjs/common';
import { KirbysModule } from './kirbys/kirbys.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AbilitiesModule } from './abilities/abilities.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      synchronize: true, // Esto en produccion debe de quitarse
      autoLoadEntities: true,
    }),
    KirbysModule,
    AbilitiesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
