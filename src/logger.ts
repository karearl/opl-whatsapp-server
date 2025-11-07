import P, { multistream } from 'pino';

export const ilTime = () =>
    new Date(
        new Date().toLocaleString('en-US', {
            timeZone: 'Asia/Jerusalem',
        }),
    );
export const LOG_FILE = './urlazyasfuck.log';
const streams = multistream([
    { stream: process.stdout },
    {
        level: 'info',
        stream: P.destination(LOG_FILE),
    },
]);

export default P(
    {
        timestamp: () => `,"time":"${ilTime()}"`,
    },
    streams,
);

export const rtlC = (s: string) =>
    s.replace(/(\p{Script=Hebrew}[^a-zA-Z\d]*\p{Script=Hebrew})/gu, match =>
        [...match].reverse().join(''),
    );
