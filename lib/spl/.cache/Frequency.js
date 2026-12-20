_declareTrait_2("@Frequency", "Frequency");
_declareMethodList_3(["@Frequency"], "Frequency", [[
  ["Duration"],
  ["self"],
  "eyA6c2VsZiB8CgkJRHVyYXRpb24oMS4wIC8gc2VsZi5pbkhlcnR6KQoJfQ==",
  function (_self) {
    return _Duration_1(_solidus_2(1.0, _inHertz_1(_self)));
  },
], [
  ["cyclesPerMinute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6ICogNjAuMAoJfQ==",
  function (_self) {
    return _asterisk_2(_inHertz_1(_self), 60.0);
  },
], [
  ["cyclesPerSecond"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6Cgl9",
  function (_self) {
    return _inHertz_1(_self);
  },
], [
  ["inGigahertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6IC8gMS4wRTkKCX0=",
  function (_self) {
    return _solidus_2(_inHertz_1(_self), _times_2(1.0, _power_2(10.0, 9.0)));
  },
], [
  ["inHertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BGcmVxdWVuY3k+PmluSGVydHonKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@Frequency>>inHertz");
  },
], [
  ["inKilohertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6IC8gMS4wRTMKCX0=",
  function (_self) {
    return _solidus_2(_inHertz_1(_self), _times_2(1.0, _power_2(10.0, 3.0)));
  },
], [
  ["inMegaherz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6IC8gMS4wRTYKCX0=",
  function (_self) {
    return _solidus_2(_inHertz_1(_self), _times_2(1.0, _power_2(10.0, 6.0)));
  },
], [
  ["inMel"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkhlcnR6LmhlcnR6VG9NZWwKCX0=",
  function (_self) {
    return _hertzToMel_1(_inHertz_1(_self));
  },
]]);
_declareMethodList_3(["Float"], "Frequency", [[
  ["Frequency"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ2hlcnR6JykKCX0=",
  function (_self) {
    return _Quantity_2(_self, "hertz");
  },
]]);
_declareMethodList_3(["@Collection"], "Frequency", [[
  ["Frequency"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KEZyZXF1ZW5jeS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _Frequency_1);
  },
], [
  ["hertzToMel"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGhlcnR6VG9NZWwvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _hertzToMel_1);
  },
], [
  ["melToHertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1lbFRvSGVydHovMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _melToHertz_1);
  },
]]);
_declareMethodList_3(["@Number"], "Frequency", [[
  ["decahertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFMSkuaGVydHoKCX0=",
  function (_self) {
    return _hertz_1(_asterisk_2(_self, _times_2(1.0, _power_2(10.0, 1.0))));
  },
], [
  ["gigahertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFOSkuaGVydHoKCX0=",
  function (_self) {
    return _hertz_1(_asterisk_2(_self, _times_2(1.0, _power_2(10.0, 9.0))));
  },
], [
  ["hectohertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFMikuaGVydHoKCX0=",
  function (_self) {
    return _hertz_1(_asterisk_2(_self, _times_2(1.0, _power_2(10.0, 2.0))));
  },
], [
  ["hertzToMel"],
  ["self"],
  "eyA6c2VsZiB8CgkJMjU5NS4wICogKDEuMCArIChzZWxmIC8gNzAwLjApKS5sb2coMTAuMCkKCX0=",
  function (_self) {
    return _asterisk_2(
      2595.0,
      _log_2(_plusSign_2(1.0, _solidus_2(_self, 700.0)), 10.0),
    );
  },
], [
  ["kilohertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFMykuaGVydHoKCX0=",
  function (_self) {
    return _hertz_1(_asterisk_2(_self, _times_2(1.0, _power_2(10.0, 3.0))));
  },
], [
  ["megaherz"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjBFNikuaGVydHoKCX0=",
  function (_self) {
    return _hertz_1(_asterisk_2(_self, _times_2(1.0, _power_2(10.0, 6.0))));
  },
], [
  ["mel"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZWxUb0hlcnR6LmhlcnR6Cgl9",
  function (_self) {
    return _hertz_1(_melToHertz_1(_self));
  },
], [
  ["melToHertz"],
  ["self"],
  "eyA6c2VsZiB8CgkJNzAwLjAgKiAoKDEwLjAgXiAoc2VsZiAvIDI1OTUuMCkpIC0gMS4wKQoJfQ==",
  function (_self) {
    return _asterisk_2(
      700.0,
      _hyphenMinus_2(_circumflexAccent_2(10.0, _solidus_2(_self, 2595.0)), 1.0),
    );
  },
]]);
