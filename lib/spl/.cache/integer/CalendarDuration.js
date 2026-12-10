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
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _components_1);
  }, ["self", "operand"]),
], [
  ["days"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDMpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 3n);
  }, ["self"]),
], [
  ["durationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1AlWSVNJURUJUglTSVTJy5mb3JtYXQoCgkJCXNlbGYuY29tcG9uZW50cwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("P%Y%M%DT%H%M%S", _components_1(_self));
  }, ["self"]),
], [
  ["hours"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 4n);
  }, ["self"]),
], [
  ["minutes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 5n);
  }, ["self"]),
], [
  ["months"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 2n);
  }, ["self"]),
], [
  ["seconds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 6n);
  }, ["self"]),
], [
  ["years"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 1n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "CalendarDuration", [[
  ["CalendarDuration"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCShlYWNoLnNpemUgPSA2KS5pZiB7CgkJCQl1bmNoZWNrZWRDYWxlbmRhckR1cmF0aW9uKGVhY2gpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignQ2FsZW5kYXJEdXJhdGlvbjogaW52YWxpZCBjb21wb25lbnRzJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_size_1(_each), 6n),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedCalendarDuration_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "CalendarDuration: invalid components");
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "CalendarDuration", [[
  ["isIso8601DurationString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oCgkJCSdeUChbMC05XStZKT8oWzAtOV0rTSk/KFswLTldK1cpPyhbMC05XStEKT8oVChbMC05XStIKT8oWzAtOV0rTSk/KFswLTldKyguWzAtOV0rKVMpPyk/JCcKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(
      _self,
      "^P([0-9]+Y)?([0-9]+M)?([0-9]+W)?([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+(.[0-9]+)S)?)?$",
    );
  }, ["self"]),
], [
  ["parseCalendarDuration"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzSXNvODYwMUR1cmF0aW9uU3RyaW5nLmlmIHsKCQkJbGV0IFsKCQkJCXllYXJzLCBtb250aHMsIHdlZWtzLCBkYXlzLAoJCQkJaG91cnMsIG1pbnV0ZXMsIHNlY29uZHMKCQkJXSA9IHNlbGYudW5jaGVja2VkUGFyc2VJc284NjAxRHVyYXRpb25MaXN0OwoJCQlkYXlzIDo9IGRheXMgKyAod2Vla3MgKiA3KTsKCQkJQ2FsZW5kYXJEdXJhdGlvbigKCQkJCVsKCQkJCQl5ZWFycywgbW9udGhzLCBkYXlzLAoJCQkJCWhvdXJzLCBtaW51dGVzLCBzZWNvbmRzCgkJCQldCgkJCSkKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isIso8601DurationString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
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
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseCalendarDuration"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUNhbGVuZGFyRHVyYXRpb24gewoJCQlzZWxmLmVycm9yKCdTdHJpbmc+PnBhcnNlQ2FsZW5kYXJEdXJhdGlvbjogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseCalendarDuration_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseCalendarDuration: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedParseIso8601DurationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCByZWdleCA9IC9QKD86KFxkKylZKT8oPzooXGQrKU0pPyg/OihcZCspVyk/KD86KFxkKylEKT8oPzpUKD86KFxkKylIKT8oPzooXGQrKU0pPyg/OihcZCsoXC5cZCspPylTKT8pPyQvOwoJCWNvbnN0IFtfdW51c2VkLCB5ZWFycywgbW9udGhzLCB3ZWVrcywgZGF5cywgaG91cnMsIG1pbnV0ZXMsIHNlY29uZHNdID0gX3NlbGYubWF0Y2gocmVnZXgpOwoJCXJldHVybiBbeWVhcnMsIG1vbnRocywgd2Vla3MsIGRheXMsIGhvdXJzLCBtaW51dGVzLCBzZWNvbmRzXS5tYXAoZnVuY3Rpb24oeCkgewoJCQlyZXR1cm4geCA/IE51bWJlcih4KSA6IDA7CgkJfSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const regex =
      /P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(\.\d+)?)S)?)?$/;
    const [_unused, years, months, weeks, days, hours, minutes, seconds] = _self
      .match(regex);
    return [years, months, weeks, days, hours, minutes, seconds].map(
      function (x) {
        return x ? Number(x) : 0;
      },
    );
  }, ["self"]),
]]);
