"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const terminus_1 = require("@nestjs/terminus");
const prisma_module_1 = require("./prisma/prisma.module");
const transactions_module_1 = require("./transactions/transactions.module");
const cashflow_module_1 = require("./cashflow/cashflow.module");
const homegoals_module_1 = require("./homegoals/homegoals.module");
const properties_module_1 = require("./properties/properties.module");
const mortgages_module_1 = require("./mortgages/mortgages.module");
const investments_module_1 = require("./investments/investments.module");
const auth_module_1 = require("./auth/auth.module");
const users_controller_1 = require("./users/users.controller");
const households_controller_1 = require("./households/households.controller");
const health_controller_1 = require("./health/health.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            terminus_1.TerminusModule,
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            transactions_module_1.TransactionsModule,
            cashflow_module_1.CashflowModule,
            homegoals_module_1.HomeGoalsModule,
            properties_module_1.PropertiesModule,
            mortgages_module_1.MortgagesModule,
            investments_module_1.InvestmentsModule,
        ],
        controllers: [users_controller_1.UsersController, households_controller_1.HouseholdsController, health_controller_1.HealthController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map