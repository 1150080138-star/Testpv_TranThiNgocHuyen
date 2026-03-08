"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const schedule_routes_1 = __importDefault(require("./routes/schedule.routes"));
const invoice_routes_1 = __importDefault(require("./routes/invoice.routes"));
const error_middleware_1 = require("./middlewares/error.middleware");
const app = (0, express_1.default)();
// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express_1.default.json());
// ── Health check ──────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/schedule', schedule_routes_1.default);
app.use('/invoice', invoice_routes_1.default);
// ── Global error handler ──────────────────────────────────────────────────────
app.use(error_middleware_1.errorHandler);
// ── Start server ──────────────────────────────────────────────────────────────
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
exports.default = app;
