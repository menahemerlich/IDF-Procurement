import { Controller, Post, Param, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImagesService } from './images.service';

@Controller('images')
export class ImagesController {
    constructor(
        private readonly imagesService: ImagesService,
    ) { }

    @Post('check/:itemId')
    @UseInterceptors(FileInterceptor('image'))
    checkImage(
        @Param('itemId') itemId: string,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        return this.imagesService.checkImage(itemId, file);
    }

    @Post('set/:itemId')
    @UseInterceptors(FileInterceptor('image'))
    setImage(
        @Param('itemId') itemId: string,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        return this.imagesService.setImage(itemId, file);
    }
}
