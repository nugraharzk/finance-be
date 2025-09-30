"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MortgagesModule = void 0;
const common_1 = require("@nestjs/common");
const mortgages_service_1 = require("./mortgages.service");
const mortgages_controller_1 = require("./mortgages.controller");
let MortgagesModule = class MortgagesModule {
};
exports.MortgagesModule = MortgagesModule;
exports.MortgagesModule = MortgagesModule = __decorate([
    (0, common_1.Module)({ controllers: [mortgages_controller_1.MortgagesController], providers: [mortgages_service_1.MortgagesService] })
], MortgagesModule);
//# sourceMappingURL=mortgages.module.js.map