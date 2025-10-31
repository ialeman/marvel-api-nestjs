import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CharactersModule } from './modules/characters/characters.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [CharactersModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
