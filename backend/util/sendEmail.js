// import nodemailer from 'nodemailer';


// export const sendMail = async (to,subject,message)=>{
//     try {
//         const transporter = nodemailer.createTransport({
//             service:'Gmail',
//             auth:{
//                 user:process.env.EMAIL_USER,
//                 pass:process.env.EMAIL_PASS
//             }
//         });
//         const mailOptions = {
//             from:process.env.EMAIL_USER,
//             to,
//             subject,
//             message
//         };
//         await transporter.sendMail(mailOptions);
//     } catch (error) {
//         console.log("Error in sending mail ",error);
//     }
// }



import {BrevoClient} from '@getbrevo/brevo';

export const sendMail = async(email,subject,message)=>{
    try {
        const brevo = new BrevoClient({apiKey:process.env.BREVO_API_KEY});
        await brevo.transactionalEmails.sendTransacEmail({
            sender:{
                name: process.env.EMAIL_SENDER_NAME || 'Spree',
                email: process.env.EMAIL_USER
            },
            to:[ {email}],
            subject:subject,
            htmlContent:message
        });
        return true;
        
    } catch (error) {
        console.log("Email Error",error);
        return false;
        
    }
};