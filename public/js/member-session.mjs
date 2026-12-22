export async function readyMember(auth,user){
 if(!user||auth.currentUser?.uid!==user.uid)throw Error('Please sign in again.');
 const uid=user.uid;await user.reload();if(auth.currentUser?.uid!==uid)throw Error('Your account changed. Please sign in again.');
 const result=await user.getIdTokenResult(true);if(auth.currentUser?.uid!==uid||result.claims.sub!==uid)throw Error('Your account changed. Please sign in again.');
 if(user.emailVerified!==true||result.claims.email_verified!==true)throw Error('Open your verification email, then choose Check my email. Your free account stays available.');
 return {uid,token:result.token};
}
