const axios = require('axios');


const API_BASE_URL = 'http://localhost:3000/api/admin'; //HERE IS A MAIN ADMIN API ADDRESS FOR CALLING API
const USERS_URL = 'http://localhost:3003/admin/users'
const EVENTS_URL = 'http://localhost:3003/admin/events'
const GIFTS_URL = 'http://localhost:3003/admin/gifts'
/**
 * This is a js file for providing proper functions, which will be used in the programmes creation
 */

/**
 * Shows proper main admin panel, where admin can navigate to modify proper tables.
 */
const showMainAdminPanel = (req,res)=>{
 res.render('admin/mainAdminPanel',{title: "Admin Page",header: "Main Admin Panel",users_url:"/admin/users" , event_url:"/admin/events" , gift_url:"/admin/gifts"});
}
/**
 * Main function for calling API used in other functions
 * @param resource
 * @param page
 * @param limit
 * @returns {Promise<any>}
 */
const fetchPaginatedData = async (resource, page = 1, limit = 10) => {
 try {
  const response = await axios.get(`${API_BASE_URL}/${resource}`, {
   params: {
    page: page,
    limit: limit
   }
  });
  return response.data; // Data returned from the backend
 } catch (error) {
  console.error('Error fetching data:', error.message);
  throw error;
 }
};

const showUsers = async (req, res) => {
 let page = parseInt(req.query.page) || 1;
 if (page < 0) {
  page = 1
 }
 let limit = parseInt(req.query.limit) || 10;
 if (limit > 20) {
  limit = 20
 } else if (limit < 0) {
  limit = 10
 }
 try {
 const {data} = await fetchPaginatedData('users', page, limit);
  res.render("admin/mainViewTable",{title:'User Table - Admin Access',table:'Users',data:data,detailed_url:"/admin/users/detailed",add_url:USERS_URL+"/add",remove_url:USERS_URL+"/delete",edit_url:USERS_URL+"/edit",ID:"IdUser",IsGift:false})
 } catch (error) {
  console.error('Failed to load users:', error.message);
  res.render("error.ejs",{message:"There was an error loading data or something else!"})
 }

}

const showEvents = async (req, res) => {
 let page = parseInt(req.query.page) || 1;
 if (page < 0) {
  page = 1
 }
 let limit = parseInt(req.query.limit) || 10;
 if (limit > 20) {
  limit = 20
 } else if (limit < 0) {
  limit = 10
 }
 try {
  const {data} = await fetchPaginatedData('events', page, limit);
  res.render("admin/mainViewTable",{title:'Event Table - Admin Access',table:'Events',data:data,detailed_url:"/admin/events/detailed",add_url:EVENTS_URL+"/add",remove_url:EVENTS_URL+"/delete",edit_url:EVENTS_URL+"/edit",ID:"IdEvent",IsGift:false})
 } catch (error) {
  console.error('Failed to load events:', error.message);
  res.render("error.ejs",{message:"There was an error loading data or something else!"})
 }

}

const showGifts = async (req, res) => {
 let page = parseInt(req.query.page) || 1;
 if (page < 0) {
  page = 1
 }
 let limit = parseInt(req.query.limit) || 10;
 if (limit > 20) {
  limit = 20
 } else if (limit < 0) {
  limit = 10
 }
 try {
  const {data} = await fetchPaginatedData('gifts', page, limit);
  res.render("admin/mainViewTable",{title:'Gift Table - Admin Access',table:'Gifts',data:data,detailed_url:"/admin/gifts/detailed",add_url:GIFTS_URL+"/add",remove_url:GIFTS_URL+"/delete",edit_url:GIFTS_URL+"/edit",ID:"IdEvent",IsGift:true})
 } catch (error) {
  console.error('Failed to load gifts:', error.message);
  res.render("error.ejs",{message:"There was an error loading data or something else!"})
 }

}

const fetchPaginatedDataDetailed = async (resource, page = 1, limit = 10) => {
 try {
  const response = await axios.get(`${API_BASE_URL}/${resource}/detailed`, {
   params: {
    page: page,
    limit: limit
   }
  });
  return response.data; // Data returned from the backend
 } catch (error) {
  console.error('Error fetching data:', error.message);
  throw error;
 }
};
const showUsersDetailed = async (req, res) => {
 let page = parseInt(req.query.page) || 1;
 if (page < 0) {
  page = 1
 }
 let limit = parseInt(req.query.limit) || 10;
 if (limit > 20) {
  limit = 20
 } else if (limit < 0) {
  limit = 10
 }
 try {
  const {data} = await fetchPaginatedDataDetailed('users', page, limit);
  res.render("admin/detailedViewTable",{title:'User Table - Admin Access',table:'Users',data:data,normal_url:"/admin/users",add_url:USERS_URL+"/add",remove_url:USERS_URL+"/delete",edit_url:USERS_URL+"/edit",ID:"Id User",IsGift:false})
 } catch (error) {
  console.error('Failed to load users:', error.message);
  res.render("error.ejs",{message:"There was an error loading data or something else!"})
 }

}

const showEventsDetailed = async (req, res) => {
 let page = parseInt(req.query.page) || 1;
 if (page < 0) {
  page = 1
 }
 let limit = parseInt(req.query.limit) || 10;
 if (limit > 20) {
  limit = 20
 } else if (limit < 0) {
  limit = 10
 }
 try {
  const {data} = await fetchPaginatedDataDetailed('events', page, limit);
  console.log(data)
  res.render("admin/detailedViewTable",{title:'Event Table - Admin Access',table:'Events',data:data,normal_url:"/admin/events",add_url:EVENTS_URL+"/add",remove_url:EVENTS_URL+"/delete",edit_url:EVENTS_URL+"/edit",ID:"Id Event",IsGift:false})
 } catch (error) {
  console.error('Failed to load events:', error.message);
  res.render("error.ejs",{message:"There was an error loading data or something else!"})
 }

}

const showGiftsDetailed = async (req, res) => {
 let page = parseInt(req.query.page) || 1;
 if (page < 0) {
  page = 1
 }
 let limit = parseInt(req.query.limit) || 10;
 if (limit > 20) {
  limit = 20
 } else if (limit < 0) {
  limit = 10
 }
 try {
  const {data} = await fetchPaginatedDataDetailed('gifts', page, limit);
  console.log(page,limit)
  res.render("admin/detailedViewTable",{title:'Gift Table - Admin Access',table:'Gifts',data:data,normal_url:"/admin/gifts",add_url:GIFTS_URL+"/add",remove_url:GIFTS_URL+"/delete",edit_url:GIFTS_URL+"/edit",ID:"Id Event",IsGift:true})
 } catch (error) {
  console.error('Failed to load gifts:', error.message);
  res.render("error.ejs",{message:"There was an error loading data or something else!"})
 }

}

module.exports = { showMain : showMainAdminPanel,
showUsers : showUsers,
 showEvents:showEvents,
 showGifts:showGifts,
 showUsersDetailed,
 showEventsDetailed,
 showGiftsDetailed
}