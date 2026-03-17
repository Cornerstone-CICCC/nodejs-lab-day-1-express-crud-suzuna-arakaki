"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const uuid_1 = require("uuid");
// In-memory
let employees = [
    {
        id: (0, uuid_1.v4)(),
        firstname: "Suzuna",
        lastname: "Arakaki",
        age: 25,
        isMarried: false,
    },
];
const employeeRouter = (0, express_1.Router)();
// GET search employees by firstname
// GET all employees
employeeRouter.get("/employee", (req, res) => {
    res.status(200).json(employees);
});
// GET employee by id
employeeRouter.get("");
// POST add employee
employeeRouter.post("/employee", (req, res) => {
    const newEmployee = {
        id: (0, uuid_1.v4)(),
        firstname,
        lastname,
        age,
        isMarried,
    };
    employees = [...employees, newEmployee];
    res.status(201).json(newEmployee);
});
// PUT update
// DELETE by id
exports.default = employeeRouter;
