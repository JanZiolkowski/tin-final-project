/**
 * This is a js file for providing proper functions, which will be used in the programmes creation
 */

/**
 * Shows proper main admin panel, where admin can navigate to modify proper tables.
 */
const showMainAdminPanel = (req,res)=>{
 res.render('admin/mainAdminPanel',{});
}


module.exports = { showMain : showMainAdminPanel}