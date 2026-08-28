var isFinished = false;

function setDone(cb) {
  if (isFinished) {
    return;
  }
  isFinished = true;
  const data = {
    id_course,
    id_snap_bahan_belajar,
  };
  data[csrfName] = tokenGlobal;

  $.ajax({
    type: 'POST',
    url: baseUrl + 'mooc/bahan_belajar/set_done',
    data: data,
    dataType: 'json',
    success: function (res) {
      if (res.csrf_hash) tokenGlobal = res.csrf_hash;
      else if (res.token) tokenGlobal = res.token;
      $('.status-done-wrapper').html(res.html);
      $('.done-bahan-' + id_snap_bahan_belajar).html(
        '<div class="badge badge-sm badge-success">Selesai</div>',
      );
      console.log(
        /* Status berhasil disimpan */ 'Berhasil: setDone tereksekusi ke database.',
      );
      toastrAlert('success', 'Berhasil', res.message);
      cb && cb();
    },
    error: function (e) {
      console.error(/* Gagal request ajax */ 'Gagal mengeksekusi setDone:', e);
    },
  });
}