import type { Prisma } from "@prisma/client";
import type { Context } from "elysia";
import prisma from "../../../../../lib/prisma";

type FormCreate = Prisma.HomeGetPayload<{
    select: {
        name: true;
        date: true;
    }
}>

export default async function createHome(context: Context) {
    const body = context.body as FormCreate;

    await prisma.home.create({
        data: {
            name: body.name,
            date: body.date,
        }
    })

    return {
        success: true,
        message: "Home created successfully",
        data: {
            ...body
        }
    }
}