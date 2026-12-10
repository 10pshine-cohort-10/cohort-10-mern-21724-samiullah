import pino from 'pino';

const logger = pino({
transport:{
    target: 'pino-pretty',
    options:{
        translateTime: "SYS:dd-mm-yyyy hh:MM:ss TT",
    }
}
});

export default logger;