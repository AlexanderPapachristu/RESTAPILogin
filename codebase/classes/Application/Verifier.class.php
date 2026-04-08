<?php
namespace Application;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class Verifier
{
    public $userId;
    public $role;

    public function decode($jwt) 
    {   
        if (!empty($jwt)) {
            // Trim whitespace from token string.
            $jwt = trim($jwt);

            // Remove the 'Bearer ' prefix, if present, in the event we're getting an Authorization header that's using it.
            if (substr($jwt, 0, 7) === 'Bearer ') {
                $jwt = substr($jwt, 7);
            }

            // Attempt to decode the token:
            try {
                $token = JWT::decode($jwt, new Key("THiS_is_A_rANDom_sTrinG", 'HS256'));
                $this->userId = $token->userId ?? null;
                $this->role = $token->role ?? 'user';
            } catch (\Throwable $e) {
                // The token wasn't valid.
                $this->userId = null;
            }
        }
    }
}