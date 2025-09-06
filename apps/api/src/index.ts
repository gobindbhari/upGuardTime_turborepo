import express from "express";
import cors from "cors";
import verifyJWT from "./middlewares/middlewares.js";
import { createUser, loginUser } from "./controllers/user.controller.js";
import { checkStatusByWebsiteId, createWebsite, deleteWebsiteById, getAllUserWebsite, getAllWebsite } from "./controllers/website.controller.js";
import { createRegion, deleteRegion, getAllregion } from "./controllers/region.controller.js";
import { getAllWebsiteTicks } from "./controllers/websiteTick.controller.js";
import { createRedisConsumerGroup } from "./controllers/redis.controller.js";
import { PORT } from "./lib/constants.js";



const app = express();
app.use(cors());

const Port = PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('server is running')
});

// Create streams and consumer groups
app.get('/create/stream/:streamsName/consumer-group/:consumerGroupName', createRedisConsumerGroup)

// User
app.post('/create-user', createUser);

app.post('/log-in-user', loginUser);


// Website
app.post('/create-website', verifyJWT, createWebsite);

app.get('/all-website', getAllWebsite);

app.get('/all-user-website', verifyJWT, getAllUserWebsite)

app.get('/delete-website/:websiteId', deleteWebsiteById)

app.get('/status/:websiteId', verifyJWT, checkStatusByWebsiteId)


// Region
app.get('/create-region/:region', createRegion)

app.get('/all-region', getAllregion)

app.get('/delete-region/:regionName', deleteRegion)


// Website_tick
app.get('/get-all-website-ticks', getAllWebsiteTicks)


app.listen(Port, () => {
    console.log(`serveris running on http://localhost:${Port}`)
})