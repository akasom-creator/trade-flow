import { Controller, Get, Post, Body, Query, Param, UseGuards, Patch } from '@nestjs/common';
import { MarketplaceService } from './marketplace.service';
import { RegisterProviderDto, SearchProviderDto, ReviewProviderDto, CreateTradeListingDto, SearchTradeListingDto } from './dto/marketplace.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';
import { GetUser } from '../common/decorators/get-user.decorator';
import { Public } from '../common/decorators';

@Controller('marketplace')
@UseGuards(JwtAuthGuard)
export class MarketplaceController {
    constructor(private readonly marketplaceService: MarketplaceService) { }

    @Post('register')
    async register(@GetUser('id') userId: string, @Body() dto: RegisterProviderDto) {
        return this.marketplaceService.registerProvider(userId, dto);
    }

    @Public()
    @Get('search')
    async search(@Query() filters: SearchProviderDto) {
        return this.marketplaceService.searchProviders(filters);
    }

    @Public()
    @Get('providers')
    async listProviders(@Query() filters: SearchProviderDto) {
        return this.marketplaceService.searchProviders(filters);
    }

    @Public()
    @Get('provider/:id')
    async getDetails(@Param('id') id: string) {
        return this.marketplaceService.getProviderDetails(id);
    }

    @Post('provider/:id/review')
    async addReview(
        @GetUser('id') userId: string,
        @Param('id') providerId: string,
        @Body() dto: ReviewProviderDto,
    ) {
        return this.marketplaceService.addReview(userId, providerId, dto);
    }

    // Trade Listings (Premium)
    @Post('listings')
    async createListing(@GetUser('id') userId: string, @Body() dto: CreateTradeListingDto) {
        return this.marketplaceService.createTradeListing(userId, dto);
    }

    @Public()
    @Get('listings')
    async searchListings(@Query() filters: SearchTradeListingDto) {
        return this.marketplaceService.searchTradeListings(filters);
    }

    @Public()
    @Get('listings/:id')
    async getListingDetails(@Param('id') id: string) {
        return this.marketplaceService.getTradeListingDetails(id);
    }

    // Admin Routes
    @Patch('admin/approve/:id')
    @UseGuards(AdminGuard)
    async approve(@Param('id') id: string, @GetUser('id') adminId: string) {
        return this.marketplaceService.approveProvider(id, adminId);
    }

    @Patch('admin/reject/:id')
    @UseGuards(AdminGuard)
    async reject(@Param('id') id: string, @Body('reason') reason: string) {
        return this.marketplaceService.rejectProvider(id, reason);
    }
}
