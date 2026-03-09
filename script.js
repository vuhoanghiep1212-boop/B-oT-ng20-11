function scrollToSection(id){

document.getElementById(id).scrollIntoView({
behavior:"smooth"
});

}



function openPopup(type){

let text="";

if(type==="loingo"){
text = `
<h2>Lời Ngỏ</h2>

<p style="text-align:center;font-style:italic;">
Sông sâu phải bắc cầu kiều<br>
Muốn con hay chữ phải yêu lấy thầy.
</p>

<p>
Sinh ra mỗi người đều hình thành cho mình những ước mơ và hoài bão trong tương lai.
Để đạt được điều đó, không ai trong chúng ta có thể quên công lao to lớn của thầy cô.
Từng nét chữ, từng bài giảng, từng lời dạy bảo ân cần của thầy cô đã trở thành hành
trang quý giá theo chúng em suốt chặng đường dài.
</p>

<p>
Nhắc đến nghề giáo, chắc hẳn ai cũng sẽ nghĩ đến một nghề cao quý – nghề “trồng người”.
Thầy cô giống như những người lái đò thầm lặng, ngày ngày đưa bao thế hệ học sinh
cập bến tri thức. Những bài giảng trên lớp không chỉ giúp chúng em mở mang kiến thức
mà còn dạy chúng em cách sống, cách làm người.
</p>

<p>
Nhân ngày Nhà giáo Việt Nam 20-11, tập thể chúng em xin gửi đến thầy cô những lời tri ân
sâu sắc nhất. Kính chúc thầy cô luôn mạnh khỏe, hạnh phúc và tiếp tục dìu dắt chúng em
trên con đường chinh phục tri thức.
</p>
`;
}

if(type==="truyen"){
text = `
<h2>Truyện Ngắn</h2>

<h3>Người Thầy Năm Ấy</h3>

<p>
Ngày ấy, tôi là một cậu học trò khá bướng bỉnh. Tôi thường xuyên nói chuyện
trong giờ học, làm bài qua loa và nhiều lần khiến thầy giáo phải nhắc nhở.
Có lần, vì không làm bài tập, tôi bị thầy gọi lên bảng. Tôi đứng im lặng,
cúi đầu, nghĩ rằng chắc chắn sẽ bị mắng rất nhiều.
</p>

<p>
Nhưng thầy chỉ nhẹ nhàng nói:
“Thầy biết em có thể làm tốt hơn thế. Đừng để sự lười biếng
làm mất đi tương lai của mình.”
</p>

<p>
Câu nói ấy lúc đó tôi không nghĩ nhiều. Nhưng dần dần,
mỗi khi định bỏ bê việc học, tôi lại nhớ đến ánh mắt
nghiêm nghị nhưng đầy kỳ vọng của thầy.
</p>

<p>
Nhiều năm trôi qua, tôi đã trưởng thành và có công việc ổn định.
Một ngày nọ, tôi quay lại ngôi trường cũ. Lớp học vẫn vậy,
hàng cây trước sân trường vẫn đứng đó, chỉ có thời gian
là đã trôi đi rất xa.
</p>

<p>
Khi gặp lại thầy, mái tóc thầy đã bạc hơn trước. Tôi cúi đầu chào
và nói: “Thầy ơi, nếu ngày ấy thầy không kiên nhẫn với em,
có lẽ hôm nay em đã không thể đứng ở đây.”
</p>

<p>
Thầy chỉ cười hiền: “Điều thầy mong nhất không phải là lời cảm ơn,
mà là thấy các em trưởng thành.”
</p>

<p>
Lúc ấy, tôi mới hiểu rằng có những người thầy lặng lẽ
như người lái đò. Họ không cần vinh quang, chỉ mong
mỗi chuyến đò cập bến bình an.
</p>

<p>
Và chúng tôi – những học trò năm ấy – chính là
những chuyến đò mà thầy đã đưa qua dòng sông tri thức.
</p>
`;
}

if(type==="tho"){
text = `
<h2>Bài Thơ</h2>
<h3>Thầy</h3>

<p style="text-align:center;">
Lặng nhìn mái tóc thầy phai<br>
Bao năm bụi phấn tháng ngày trôi qua<br>
Trang giáo án vẫn đậm đà<br>
Dẫn bao thế hệ bước ra tương lai.
</p>

<p style="text-align:center;">
Ngày em còn bé thơ ngây<br>
Bước vào lớp học còn đầy ngỡ ngàng<br>
Thầy nâng từng nét chữ vàng<br>
Dạy em bài học nhẹ nhàng yêu thương.
</p>

<p style="text-align:center;">
Phấn trắng rơi giữa bảng đen<br>
Như bao năm tháng lặng yên hiến dâng<br>
Thầy như ngọn lửa âm thầm<br>
Soi con đường sáng bao lần chúng em.
</p>

<p style="text-align:center;">
Thời gian lặng lẽ trôi nhanh<br>
Tóc thầy đã điểm màu xanh sương chiều<br>
Bao lời dạy dỗ thân yêu<br>
Theo em suốt cả hành trình trưởng thành.
</p>

<p style="text-align:center;">
Mai này dù có đi xa<br>
Vẫn còn vang mãi lời ca ân tình<br>
Công thầy như núi nghĩa sinh<br>
Cho em vững bước hành trình tương lai.
</p>

<p style="text-align:center;">
Nhân ngày Nhà giáo Việt Nam<br>
Chúng em xin gửi muôn vàn tri ân<br>
Chúc thầy sức khỏe muôn phần<br>
Dìu bao thế hệ tới gần ước mơ.
</p>
`;
}

if(type==="mem1"){
text = `
<h2>Kỷ Niệm 1</h2>

<img src="images/sinh nhật thầy Hùng.jpg" class="memory-img">

<p>Sinh nhật thầy Hùng – một ngày rất vui của lớp. 
Cả lớp cùng nhau chuẩn bị bánh và bất ngờ chúc mừng thầy 🎂</p>
`;
}

if(type==="mem2"){
text = `
<h2>Kỷ Niệm 2</h2>

<img src="images/HĐTN11.jpg" class="memory-img">

<p>Hoạt động trải nghiệm đáng nhớ của lớp tại 
Bảo tàng Lịch sử Quân sự Việt Nam.</p>
`;
}

if(type==="mem3"){
text = `
<h2>Kỷ Niệm 3</h2>

<img src="images/HĐTN12.jpg" class="memory-img">

<p>Chuyến tham quan Hoàng Thành Thăng Long cùng thầy 
và những người bạn của lớp.</p>
`;
}


document.getElementById("popupText").innerHTML=text;

document.getElementById("popup").style.display="flex";

}



function closePopup(){

document.getElementById("popup").style.display="none";

}



function addWish(){

let name = document.getElementById("name").value;
let message = document.getElementById("message").value;

if(name === "" || message === ""){
alert("Vui lòng nhập đầy đủ thông tin");
return;
}

let wishHTML = `
<div class="wish">
<p>${message}</p>
<span class="sender">— ${name}</span>
</div>
`;

document.getElementById("wish-list").innerHTML += wishHTML;

document.getElementById("name").value = "";
document.getElementById("message").value = "";

}
