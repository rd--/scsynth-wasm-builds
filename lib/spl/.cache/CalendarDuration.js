_declareType_6(
  "CalendarDuration",
  false,
  "CalendarDuration",
  ["@Object", "@Store", "@Equal", "@Compare"],
  ["components"],
  "List",
);
_declareMethodList_3(["CalendarDuration"], "CalendarDuration", [[
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJY29tcGFyZU9uKHNlbGYsIG9wZXJhbmQsIGNvbXBvbmVudHMvMSkKCX0=",
  function (_self, _operand) {
    return _compareOn_3(_self, _operand, _components_1);
  },
], [
  ["days"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDMpCgl9",
  function (_self) {
    return _at_2(_components_1(_self), 3n);
  },
], [
  ["durationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1AlWSVNJURUJUglTSVTJy5mb3JtYXQoCgkJCXNlbGYuY29tcG9uZW50cwoJCSkKCX0=",
  function (_self) {
    return _format_2("P%Y%M%DT%H%M%S", _components_1(_self));
  },
], [
  ["hours"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDQpCgl9",
  function (_self) {
    return _at_2(_components_1(_self), 4n);
  },
], [
  ["minutes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDUpCgl9",
  function (_self) {
    return _at_2(_components_1(_self), 5n);
  },
], [
  ["months"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDIpCgl9",
  function (_self) {
    return _at_2(_components_1(_self), 2n);
  },
], [
  ["seconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDYpCgl9",
  function (_self) {
    return _at_2(_components_1(_self), 6n);
  },
], [
  ["years"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDEpCgl9",
  function (_self) {
    return _at_2(_components_1(_self), 1n);
  },
]]);
_declareMethodList_3(["List"], "CalendarDuration", [[
  ["CalendarDuration"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCShlYWNoLnNpemUgPSA2KS5pZiB7CgkJCQl1bmNoZWNrZWRDYWxlbmRhckR1cmF0aW9uKGVhY2gpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignQ2FsZW5kYXJEdXJhdGlvbjogaW52YWxpZCBjb21wb25lbnRzJykKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_each) {
      return _if_3(_equalsSign_2(_size_1(_each), 6n), function () {
        return _uncheckedCalendarDuration_1(_each);
      }, function () {
        return _error_2(_self, "CalendarDuration: invalid components");
      });
    });
  },
]]);
_declareMethodList_3(["String"], "CalendarDuration", [[
  ["isIso8601DurationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oCgkJCSdeUChbMC05XStZKT8oWzAtOV0rTSk/KFswLTldK1cpPyhbMC05XStEKT8oVChbMC05XStIKT8oWzAtOV0rTSk/KFswLTldKyguWzAtOV0rKVMpPyk/JCcKCQkpCgl9",
  function (_self) {
    return _matchesRegularExpression_2(
      _self,
      "^P([0-9]+Y)?([0-9]+M)?([0-9]+W)?([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+(.[0-9]+)S)?)?$",
    );
  },
], [
  ["parseCalendarDuration"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzSXNvODYwMUR1cmF0aW9uU3RyaW5nLmlmIHsKCQkJbGV0IFsKCQkJCXllYXJzLCBtb250aHMsIHdlZWtzLCBkYXlzLAoJCQkJaG91cnMsIG1pbnV0ZXMsIHNlY29uZHMKCQkJXSA9IHNlbGYudW5jaGVja2VkUGFyc2VJc284NjAxRHVyYXRpb25MaXN0OwoJCQlkYXlzIDo9IGRheXMgKyAod2Vla3MgKiA3KTsKCQkJQ2FsZW5kYXJEdXJhdGlvbigKCQkJCVsKCQkJCQl5ZWFycywgbW9udGhzLCBkYXlzLAoJCQkJCWhvdXJzLCBtaW51dGVzLCBzZWNvbmRzCgkJCQldCgkJCSkKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(_isIso8601DurationString_1(_self), function () {
      let __SplVar1 = _assertIsOfSize_2(
        _uncheckedParseIso8601DurationList_1(_self),
        7n,
      );
      let _years = _at_2(__SplVar1, 1n);
      let _months = _at_2(__SplVar1, 2n);
      let _weeks = _at_2(__SplVar1, 3n);
      let _days = _at_2(__SplVar1, 4n);
      let _hours = _at_2(__SplVar1, 5n);
      let _minutes = _at_2(__SplVar1, 6n);
      let _seconds = _at_2(__SplVar1, 7n);
      _days = _plusSign_2(_days, _asterisk_2(_weeks, 7n));
      return _CalendarDuration_1([
        _years,
        _months,
        _days,
        _hours,
        _minutes,
        _seconds,
      ]);
    }, function () {
      return _elseClause_0();
    });
  },
], [
  ["parseCalendarDuration"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUNhbGVuZGFyRHVyYXRpb24gewoJCQlzZWxmLmVycm9yKCdTdHJpbmc+PnBhcnNlQ2FsZW5kYXJEdXJhdGlvbjogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  function (_self) {
    return _parseCalendarDuration_2(_self, function () {
      return _error_2(_self, "String>>parseCalendarDuration: invalid input");
    });
  },
], [
  ["uncheckedParseIso8601DurationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCByZWdleCA9IC9QKD86KFxkKylZKT8oPzooXGQrKU0pPyg/OihcZCspVyk/KD86KFxkKylEKT8oPzpUKD86KFxkKylIKT8oPzooXGQrKU0pPyg/OihcZCsoXC5cZCspPylTKT8pPyQvOwoJCWNvbnN0IFtfdW51c2VkLCB5ZWFycywgbW9udGhzLCB3ZWVrcywgZGF5cywgaG91cnMsIG1pbnV0ZXMsIHNlY29uZHNdID0gX3NlbGYubWF0Y2gocmVnZXgpOwoJCXJldHVybiBbeWVhcnMsIG1vbnRocywgd2Vla3MsIGRheXMsIGhvdXJzLCBtaW51dGVzLCBzZWNvbmRzXS5tYXAoZnVuY3Rpb24oeCkgewoJCQlyZXR1cm4geCA/IE51bWJlcih4KSA6IDA7CgkJfSk7CgkJPgoJfQ==",
  function (_self) {
    const regex =
      /P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(\.\d+)?)S)?)?$/;
    const [_unused, years, months, weeks, days, hours, minutes, seconds] = _self
      .match(regex);
    return [years, months, weeks, days, hours, minutes, seconds].map(
      function (x) {
        return x ? Number(x) : 0;
      },
    );
  },
]]);
