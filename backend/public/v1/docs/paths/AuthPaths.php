<?php

use OpenApi\Annotations as OA;

/**
 * @OA\Post(
 *     path="/auth/register",
 *     tags={"auth"},
 *     summary="Register a new user account",
 *     security={},
 *     @OA\RequestBody(
 *         required=true,
 *         @OA\JsonContent(ref="#/components/schemas/UserInput")
 *     ),
 *     @OA\Response(
 *         response=201,
 *         description="User registered and JWT token issued",
 *         @OA\JsonContent(ref="#/components/schemas/AuthResponse")
 *     ),
 *     @OA\Response(response=400, description="Validation error", @OA\JsonContent(ref="#/components/schemas/Error"))
 * )
 *
 * @OA\Post(
 *     path="/auth/login",
 *     tags={"auth"},
 *     summary="Log in and obtain a JWT token",
 *     security={},
 *     @OA\RequestBody(
 *         required=true,
 *         @OA\JsonContent(ref="#/components/schemas/LoginInput")
 *     ),
 *     @OA\Response(
 *         response=200,
 *         description="Authenticated user and JWT token",
 *         @OA\JsonContent(ref="#/components/schemas/AuthResponse")
 *     ),
 *     @OA\Response(response=401, description="Invalid email or password", @OA\JsonContent(ref="#/components/schemas/Error"))
 * )
 *
 * @OA\Get(
 *     path="/auth/me",
 *     tags={"auth"},
 *     summary="Get current authenticated user profile",
 *     @OA\Response(
 *         response=200,
 *         description="Current user data",
 *         @OA\JsonContent(ref="#/components/schemas/User")
 *     ),
 *     @OA\Response(response=401, description="Unauthorized", @OA\JsonContent(ref="#/components/schemas/Error"))
 * )
 */
class AuthPaths {}