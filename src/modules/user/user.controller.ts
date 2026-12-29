import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { userService } from "./user.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResopnse } from "../../utils/sendResponse";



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

const getMyProfile = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        // const { accessToken } = req.cookies;
        console.log(req.user, "user Request from user controller");
        // const verifiedToken = jwtUtils.verifyToken(accessToken, config.jwt_access_secret)
        // if (typeof verifiedToken === "string") {
        //     throw new Error(verifiedToken);
        // }
        const profile = await userService.getMyProfileFromDB(req.user?.id as string);

        sendResopnse(res, {
            success: true,
            statusCode: httpStatus.OK,
            message: "profile from database",
            data: profile
        });
    },
);

const updateMyProfile = catchAsync( async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id as string;
    const payload = req.body

    const udpatedProfile = await userService.updateMyProfileInDB(userId, payload);
    sendResopnse(res, {
        success: true,
        statusCode: httpStatus.OK,
        message: "user profile updated successfully",
        data: {udpatedProfile}
    })
})

export const userController = {
    registerUser,
    getMyProfile,
    updateMyProfile
};
