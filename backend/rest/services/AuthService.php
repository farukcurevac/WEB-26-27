<?php
require_once __DIR__ . '/../dao/UserDao.php';
require_once __DIR__ . '/UserService.php';
require_once __DIR__ . '/../../utils/Validator.php';
require_once __DIR__ . '/../../utils/exceptions.php';
require_once __DIR__ . '/../../utils/Logger.php';
require_once __DIR__ . '/../../utils/Roles.php';
require_once __DIR__ . '/../../config/config.php';

use Firebase\JWT\JWT;

class AuthService
{
    private $user_dao;
    private $user_service;

    public function __construct()
    {
        $this->user_dao = new UserDao();
        $this->user_service = new UserService($this->user_dao);
    }

    public function register($data)
    {
        // Nikada ne dopusti klijentu da sam postavi 'role' => 'admin' pri registraciji
        $data['role'] = Roles::USER;

        $user = $this->user_service->add($data);
        Logger::info("REGISTER user={$user['id']} role={$user['role']}");

        return [
            'user'  => $user,
            'token' => $this->create_token($user)
        ];
    }

    public function login($data)
    {
        Validator::required($data, ['email', 'password']);

        $email = strtolower(trim($data['email']));
        $user = $this->user_dao->get_user_by_email($email);

        // Ista poruka za nepoznat email i pogrešnu lozinku
        if (!$user || !password_verify($data['password'], $user['password_hash'])) {
            Logger::error("LOGIN FAILED email={$email}");
            throw new UnauthorizedException('Invalid email or password.');
        }

        unset($user['password_hash']);
        Logger::info("LOGIN user={$user['id']} role={$user['role']}");

        return [
            'user'  => $user,
            'token' => $this->create_token($user)
        ];
    }

    public function get_me($user_id)
    {
        return $this->user_service->get_by_id($user_id);
    }

    public function update_me($user_id, $data)
    {
        // Korisnik ne smije sam sebi promijeniti ulogu preko /auth/me
        unset($data['role']);
        return $this->user_service->update($data, $user_id);
    }

    private function create_token($user)
    {
        $payload = [
            'user' => [
                'id'         => (int) $user['id'],
                'email'      => $user['email'],
                'first_name' => $user['first_name'],
                'last_name'  => $user['last_name'],
                'role'       => $user['role']
            ],
            'iat' => time(),
            'exp' => time() + (int) Config::JWT_EXPIRATION()
        ];

        return JWT::encode($payload, Config::JWT_SECRET(), 'HS256');
    }
}