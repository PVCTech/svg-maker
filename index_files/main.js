function ZoomIn()
{
    var W = parseInt($('#Width').val());
    var H = parseInt($('#Height').val());
    var ZoomLevel = parseInt($('#Zoom_Level').val());
    
    ZoomLevel = ZoomLevel + 1;
    var Z = 1 + ZoomLevel * 0.25;
    var TSLXY = ZoomLevel * 0.25 * W/2;
    
    $('#KQImg').css('transform','translate(' + TSLXY + 'px,' + TSLXY + 'px) scale(' + Z + ')');
    $('#Zoom_Level').val(ZoomLevel);
}

function ZoomOut()
{
    var W = parseInt($('#Width').val());
    var H = parseInt($('#Height').val());
    
    var ZoomLevel = parseInt($('#Zoom_Level').val());
    if (ZoomLevel > 0)
    {
        ZoomLevel = ZoomLevel - 1;
        var Z = 1 + ZoomLevel * 0.25;
        var TSLXY = ZoomLevel * 0.25 * W/2;
        $('#KQImg').css('transform','translate(' + TSLXY + 'px,' + TSLXY + 'px) scale(' + Z + ')');
        $('#Zoom_Level').val(ZoomLevel);
    }
}


function Action()
{
    var Text = $('#WriteCode').val();
    var Header = $('#Header').val();
    var W = $('#Width').val();
    var H = $('#Height').val();
    var ZoomLevel = parseInt($('#Zoom_Level').val());
    
    Header  =  Header + 'width="' + W + '" height="' + H + '" viewbox="0 0 ' + W + ' '+H + '"  id="KQImg">';
    var Grid100x100 = $('#Grid100x100').val();
    var Grid200x200 = $('#Grid200x200').val();
    if (parseInt(W) >100 || parseInt(H) >100) {Header = Header + Grid200x200;} else {Header = Header + Grid100x100;}
    $('#KetQua').html(Header + Text + '</svg>');
    
    if (ZoomLevel < 1)
    {
        var KQDiv_Width = parseInt($('#KetQua').width());
        var Scale0 = KQDiv_Width/W;
        Scale0 = Scale0 - Scale0%0.25;
        var TSLXY = (Scale0-1) * W/2;
        $('#KQImg').css('transform','translate(' + TSLXY + 'px,' + TSLXY + 'px) scale(' + Scale0 + ')');
        ZoomLevel = (Scale0 -1)/0.25;
        $('#Zoom_Level').val(ZoomLevel);
    }
    else
    {
        var Z = 1 + ZoomLevel * 0.25;
        var TSLXY = ZoomLevel * 0.25 * W/2;
        $('#KQImg').css('transform','translate(' + TSLXY + 'px,' + TSLXY + 'px) scale(' + Z + ')');
    }
    
    $('#Ok_Button').css('background','green');
    $('#Ok_Button').css('color','black');
    setTimeout(function(){$('#Ok_Button').css('background','orange');$('#Ok_Button').css('color','white');},100);
}

function AutoAction()
{
    var Auto = $('#AutoAction_Set').val();
    if (Auto =="0")
    {
        $('#AutoAction_Set').val('1');
        $("#AutoAction_Div").css('border','green 0.2px solid');
        $("#AutoAction_Div").css('background','yellow');
        $("#AutoAction_Button").css('background','green');
        $('#Ok_Button').css('color','yellow');
        
    }
    else
    {
        $('#AutoAction_Set').val('0');
        $("#AutoAction_Div").css('background','rgba(0,0,0,0.3)');
        $('#Ok_Button').css('color','white');
        $("#AutoAction_Div").css('border','none');
        $("#AutoAction_Button").css('background','none');
    }
    
}

$('#AddRect').click(function()
{
    
    var Text = $('#WriteCode').val();
    var Add = '<rect x="0" y="0" width="100" height="100" fill="green"  stroke="rgba(0,0,0,0.5)" stroke-width="1"/>';
    $('#WriteCode').val(Text + Add);
});


$('#AddCircle').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = '<circle cx="50" cy="50" r="50" fill="blue" stroke="rgba(0,0,0,0.5)" stroke-width="1"/>';
    $('#WriteCode').val(Text + Add);
});


$('#AddEllipse').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = '<ellipse cx="50" cy="50" rx="45" ry="37" fill="blue"  stroke="red" stroke-width="1" transform="rotate(-20 50,50)"/>';
    $('#WriteCode').val(Text + Add);
});



$('#AddTamGiac').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = '<path fill="red" stroke="none" stroke-width="1" d="M10,90 l45,-90 l45,90z"/>';
    $('#WriteCode').val(Text + Add);
});


    
$('#AddNewPath').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = '<path fill="red" stroke="black" stroke-width="2" d="M';
    $('#WriteCode').val(Text + Add);
});


$('#AddNewA').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = ' A45,45 0,0,1 12,7';
    $('#WriteCode').val(Text + Add);
});


$('#AddNewS').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = ' S20,30 12,7';
    $('#WriteCode').val(Text + Add);
});


$('#AddNewQ').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = ' Q 25,25 40,50';
    $('#WriteCode').val(Text + Add);
});


$('#AddCuver').click(function()
{
    var Text = $('#WriteCode').val();
    var Add = ' c3 -90, 10 -90,90 0';
    $('#WriteCode').val(Text + Add);
});