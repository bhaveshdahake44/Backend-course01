//logger middleware to log the request and response details
const logger = (req, res, next) => {
    const start = Date.now();


    res.on('finish', () => {
        const status = res.statusCode;

        const type = 
            status >= 500 ? 'error' : status >= 400 ? 'warn' : 'ok';



            console.log(`[${type}] ${req.url} - ${status} - (${Date.now() - start}) ms`)

})
res.on('error', (err) => {
    console.error(` [Error] ${req.mothod} ${req.url} - ${err.message}`)
})

next();
}


module.exports = logger;