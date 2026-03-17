"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const path_1 = __importDefault(require("path"));
const employee_routes_1 = __importDefault(require("./routes/employee.routes"));
const app = (0, express_1.default)();
app.set("view engine", "EJS");
app.set("views", path_1.default.join(__dirname, "../src/views"));
app.use("/list", employee_routes_1.default);
app.use((req, res) => {
    res.status(404).send("Invalid routes!");
});
const PORT = process.env.PORT;
if (!PORT) {
    throw new Error("Missing PORT");
}
app.listen(PORT, () => {
    console.log(`This server is running on http://localhost:${PORT}`);
});
