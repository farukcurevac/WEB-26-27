<?php

class Logger
{
    private static $logDir = __DIR__ . '/../logs';

    private static function write($level, $message)
    {
        if (!is_dir(self::$logDir)) {
            mkdir(self::$logDir, 0777, true);
        }

        $line = '[' . date('Y-m-d H:i:s') . '] ' . $level . ' ' . $message . PHP_EOL;
        $file = ($level === 'ERROR') ? 'error.log' : 'info.log';

        file_put_contents(self::$logDir . '/' . $file, $line, FILE_APPEND | LOCK_EX);
    }

    public static function info($message)
    {
        self::write('INFO', $message);
    }

    public static function error($message)
    {
        self::write('ERROR', $message);
    }
}