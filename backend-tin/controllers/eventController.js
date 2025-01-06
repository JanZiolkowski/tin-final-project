const eventRepository = require('../repositories/eventRepo');

/**
 * @page - Default value is set for page to be displayed to page 1
 * @limit - Default value is set to 10 results per page
 * @offset - what offset should be applied to result if page number is greater than 1
 */
const paginatedEvents = (req,res) => {
    let page = parseInt(req.query.page) || 1;
    if(page<0){page=1}
    let limit = parseInt(req.query.limit) || 10;
    if (limit > 20){
        limit = 20
    }else if(limit<0){
        limit=10
    }

    const offset = (page - 1) * limit;

    eventRepository.getPaginatedResult((err,data) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({
            data: data,
            currentPage: page,
            limit: limit
        });
    },limit,offset)

}
const paginatedEventsDetailed = (req,res) => {
    let page = parseInt(req.query.page) || 1;
    if(page<0){page=1}
    let limit = parseInt(req.query.limit) || 10;
    if (limit > 20){
        limit = 20
    }else if(limit<0){
        limit=10
    }

    const offset = (page - 1) * limit;

    eventRepository.getPaginatedResultDetailed((err,data) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({
            data: data,
            currentPage: page,
            limit: limit
        });
    },limit,offset)

}

module.exports = {paginatedEvents ,paginatedEventsDetailed}