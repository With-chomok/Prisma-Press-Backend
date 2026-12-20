import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { userService } from "./user.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResopnse } from "../../utils/sendResponse";
import jwt from "jsonwebtoken"
import config from "../../config";


const registerUser = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body;

    const user = await userService.registerUserIntoDB(payload);

    // res.status(httpStatus.CREATED).json({
    //     success: true,
    //     statusCode: httpStatus.CREATED,
    //     message: "User registered successfully",
    //     data: {
    //         user,
    //     },
    // });

    // alternative way for send data
    sendResopnse(res, {
        success: true,
        statusCode: httpStatus.CREATED,
        message: "User registered successfully",
        data: {
            user,
        },
    });
});

const getMyProfile =  catchAsync(async ( req: Request, res: Response, next: NextFunction) => {
    const {accessToken} = req.cookies;
    const verifiedToken = jwt.verify(accessToken, config.jwt_access_secret);
    console.log(verifiedToken);

})


export const userController = {
    registerUser,
    getMyProfile
};
