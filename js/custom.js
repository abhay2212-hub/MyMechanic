$('.nav-link').click(function() {

	    if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {



	      var target = $(this.hash);

	      target = target.length ? target : $('[name=' + this.hash.slice(1) +']');

	      if (target.length) {

	        $('html,body').animate({

	          scrollTop: target.offset().top - 0

	        }, 1000);

	        return false;

	      }

	    }

	  });





$(".indiCir").click(function(){

	$("[id^='servcard']").hide();

	$('.indiCir').removeClass('indiactive');

	$('#servcard' + $(this).attr('target')).fadeIn(1000);

	$(this).addClass('indiactive');

	

});



/* $(".iconArrw").click(function(){

	$("[id^='gall-tabs']").hide();

	$('.iconArrw').removeClass('indigallactive');

	$('#gall-tabs' + $(this).attr("target")).fadeIn(1000);

	$(this).addClass('indigallactive');

}); */



$("#gall-next").click(function () { 

	var divIds1 = $("#gall-tabs1").next().attr('id');

	var divIds2 = $("#gall-tabs2").next().attr('id');

	

	$('.iconArrw').removeClass('indigallactive');

	$(this).addClass('indigallactive');

	if($("#gall-tabs1").hasClass('galltab') && !$("#gall-tabs1").hasClass('galltab hidGall')){

		$("#gall-tabs1").addClass('hidGall');

		$('#'+divIds1).removeClass('hidGall');

	}else if($("#gall-tabs2").hasClass('galltab') && !$("#gall-tabs2").hasClass('galltab hidGall')){

		$("#gall-tabs2").addClass('hidGall');

		$('#'+divIds2).removeClass('hidGall');

	}

	



 });



 $("#gall-prev").click(function(){

	var divIds1 = $("#gall-tabs1").prev().attr('id');

	var divIds2 = $("#gall-tabs2").prev().attr('id');

	var divIds3 = $("#gall-tabs3").prev().attr('id');

	$('.iconArrw').removeClass('indigallactive');

	$(this).addClass('indigallactive');

	if($("#gall-tabs1").hasClass('galltab') && !$("#gall-tabs1").hasClass('galltab hidGall')){

		$("#gall-tabs1").addClass('hidGall');

		$('#'+divIds1).removeClass('hidGall');

	}else if($("#gall-tabs2").hasClass('galltab') && !$("#gall-tabs2").hasClass('galltab hidGall')){

		$("#gall-tabs2").addClass('hidGall');

		$('#'+divIds2).removeClass('hidGall');

	}else if($("#gall-tabs3").hasClass('galltab') && !$("#gall-tabs3").hasClass('galltab hidGall')){

		$("#gall-tabs3").addClass('hidGall');

		$('#'+divIds3).removeClass('hidGall');

	}

 });



$(".iconArrwMed").click(function(){

	$("[id^='media-tab']").hide();

	$('.iconArrwMed').removeClass('indimedactive');

	$('#media-tab' + $(this).attr('target')).fadeIn(1000);

	$(this).addClass('indimedactive');

});





$(".scrollWrap").click(function(){

	$("html, body").animate({ scrollTop: 0},600);

	return false;

	});





$(window).scroll(function() {

    if ($(window).scrollTop() > 200) {

         $('.scrollWrap').fadeIn();

    }

    else {

         $('.scrollWrap').fadeOut();

    }

});





$(document).ready(function() {

    

	

    //activate wow.js

     new WOW().init();

	

	var a = 0;

// $(window).scroll(function() {



//   var oTop = $('#countersocial').offset().top - window.innerHeight;

//   if (a == 0 && $(window).scrollTop() > oTop) {

//     $('.counts').each(function() {

//       var $this = $(this),

//         countTo = $this.attr('data-count');

//       $({

//         countNum: $this.text()

//       }).animate({

//           countNum: countTo

//         },



//         {

//           duration: 2000,

//           easing: 'swing',

//           step: function() {

//             $this.text(Math.floor(this.countNum));

//           },

//           complete: function() {

//             $this.text(this.countNum);

//             //alert('finished');

//           }



//         });

//     });

//     a = 1;

//   }



// });

	



	var b = 0;

$(window).scroll(function() {



  var bTop = $('#counter').offset().top - window.innerHeight;

  if (b == 0 && $(window).scrollTop() > bTop) {

    $('.count').each(function() {

      var $this = $(this),

        countTo = $this.attr('data-count');

      $({

        countNum: $this.text()

      }).animate({

          countNum: countTo

        },



        {

          duration: 2000,

          easing: 'swing',

          step: function() {

            $this.text(Math.floor(this.countNum));

          },

          complete: function() {

            $this.text(this.countNum);

            //alert('finished');

          }



        });

    });

    b = 1;

  }



});

});


$(".clsebtn").click(function(){

	$(this).closest(".popupContainer").hide(1000);

});



$(".clsebtnblog").click(function(){

	$(this).closest(".popupBlogWrap").hide(1000);

	

});



var anushChaksEl = document.getElementById("anushChaks");
if (anushChaksEl) {
    anushChaksEl.addEventListener("click", anushName);
}

var rajanChakEl = document.getElementById("rajanChak");
if (rajanChakEl) {
    rajanChakEl.addEventListener("click", rajanName);
}

var ajayKabEl = document.getElementById("ajayKab");
if (ajayKabEl) {
    ajayKabEl.addEventListener("click", ajayName);
}

var aniKabEl = document.getElementById("aniKab");
if (aniKabEl) {
    aniKabEl.addEventListener("click", anirudhName);
}

var scheduleBtnEl = document.getElementById("scheduleBtn");
if (scheduleBtnEl) {
    scheduleBtnEl.addEventListener("click", contactUs);
}





function anushName(){

	document.getElementById("anush").style.display = "block";

    document.getElementById("rajan").style.display = "none";

	document.getElementById("ajay").style.display = "none";

	document.getElementById("anirudh").style.display = "none";

	document.getElementById("contactMain").style.display = "none";

}



function rajanName(){

	document.getElementById("rajan").style.display = "block";

	document.getElementById("anush").style.display = "none";

	document.getElementById("ajay").style.display = "none";

	document.getElementById("anirudh").style.display = "none";

	document.getElementById("contactMain").style.display = "none";

}

function ajayName(){

	document.getElementById("ajay").style.display = "block";

	document.getElementById("rajan").style.display = "none";

	document.getElementById("anush").style.display = "none";

	document.getElementById("anirudh").style.display = "none";

	document.getElementById("contactMain").style.display = "none";

}



function anirudhName(){

	document.getElementById("anirudh").style.display = "block";

	document.getElementById("ajay").style.display = "none";

	document.getElementById("rajan").style.display = "none";

	document.getElementById("anush").style.display = "none";

	document.getElementById("contactMain").style.display = "none";

	

}



function contactUs(){

	document.getElementById("contactMain").style.display = "block";

	document.getElementById("anirudh").style.display = "none";

	document.getElementById("ajay").style.display = "none";

	document.getElementById("rajan").style.display = "none";

	document.getElementById("anush").style.display = "none";

}







$(document).on('keyup',function(evt) {

    if (evt.keyCode == 27) {

       //alert('Esc key pressed.');

		$(".clsebtn").closest(".popupContainer").hide(1000);

		$(".clsebtnblog").closest(".popupBlogWrap").hide(1000);

    }

});





$("#submitBtn").click(function(){

	var retrns = appointform();

	if(!retrns){

		return;

	}

	$.ajax({
    type: "POST",
    url: "validMail.php",
    data:
      "marqName=" +
      appName +
      "&marqPhone=" +
      appMob +
      "&marqEmail=" +
      appEmail +
      "&marqBrand=" +
      appBrand +
      "&marqModel=" +
      appModel +
      "&marqMess=" +
      appMessg,
    beforeSend: function () {
      $("#errorMess").html(
        '<span style=" font-size:13px; text-align:center; color:red; width:100%;">Please Wait Data is Capturing..</span>'
      );
    },
    success: function (data) {
      setTimeout(function () {
        $("#errorMess").html(data);
        clrData();
      }, 100);
	},	
	error:(error)=>{
		console.log(error);
	}
  });

	setTimeout(clrData,7000);

	$("#errorMess").html('Thank You for your Interest with us.');

	setTimeout(thankMess,7001);

	setTimeout(function(){$(".clsebtn").closest(".popupContainer").hide(1000);}, 7300);

});



function clrData(){

	document.getElementById("contForm").reset();



}



//blog tab start here 



$(".blogTxt").click(function(){

	$("[id^='blog-']").hide();

	$('#blog-' + $(this).attr('data-blog')).fadeIn(1000);

	

});




var appName,appMob,appEmail,appBrand,appModel,appMessg,appFieldVal,appErrorMess;
function appointform(){

	var nameReg = /^[A-Za-z]+$/;
	var numberReg =  /^[0-9]+$/;
	var emailReg = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;
	appName = $("#name").val();
	appMob = $("#mob").val();
	appEmail = $("#email").val();
	appBrand = $("#brnd").val();
	appModel = $("#mod").val();
	appMessg = $("#messg").val();
	appFieldVal = new Array(appName, appMob, appEmail, appBrand, appModel, appMessg);
	appErrorMess = new Array("Name", "Mobile Number", "Email Id", "Brand Name", "Model Name");

	

	if(appFieldVal[0] == ""){

		$("#errorMess").html('Please Enter your ' +appErrorMess[0]);

		return false;

	}else if(!nameReg.test(appFieldVal[0])){

		$("#errorMess").html('Please Enter only letters');

		return false;

	}

	

	if(appFieldVal[1] == ""){

		$("#errorMess").html('Please Enter your ' +appErrorMess[1]);

		return false;

	}else if(!numberReg.test(appFieldVal[1])){

		$("#errorMess").html('Please Enter only Numbers');

		return false;

	}

	

	if(appFieldVal[2] == ""){

		$("#errorMess").html('Please Enter your ' +appErrorMess[2]);

		return false;

	}else if(!emailReg.test(appFieldVal[2])){

		$("#errorMess").html('Please Enter valid ' +appErrorMess[2]);

		return false;

	}

	return true;

}



function thankMess(){

	$("#errorMess").html(" ");

}


