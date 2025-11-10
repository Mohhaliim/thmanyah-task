"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchPodcasts = exports.deleteAllPodcasts = exports.getPodcastByItunesId = exports.getPodcasts = exports.savePodcasts = exports.disconnectDb = exports.connectDb = exports.prisma = void 0;
var primsa_1 = require("./primsa");
Object.defineProperty(exports, "prisma", { enumerable: true, get: function () { return __importDefault(primsa_1).default; } });
Object.defineProperty(exports, "connectDb", { enumerable: true, get: function () { return primsa_1.connectDb; } });
Object.defineProperty(exports, "disconnectDb", { enumerable: true, get: function () { return primsa_1.disconnectDb; } });
var podcasts_prisma_1 = require("./podcasts-prisma");
Object.defineProperty(exports, "savePodcasts", { enumerable: true, get: function () { return podcasts_prisma_1.savePodcasts; } });
Object.defineProperty(exports, "getPodcasts", { enumerable: true, get: function () { return podcasts_prisma_1.getPodcasts; } });
Object.defineProperty(exports, "getPodcastByItunesId", { enumerable: true, get: function () { return podcasts_prisma_1.getPodcastByItunesId; } });
Object.defineProperty(exports, "deleteAllPodcasts", { enumerable: true, get: function () { return podcasts_prisma_1.deleteAllPodcasts; } });
Object.defineProperty(exports, "searchPodcasts", { enumerable: true, get: function () { return podcasts_prisma_1.searchPodcasts; } });
