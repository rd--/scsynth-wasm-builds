_declareType_6(
  "TimeStamp",
  false,
  "TimeStamp",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare"],
  ["absoluteTime"],
  "Float",
);
_declareMethodList_3(["TimeStamp"], "TimeStamp", [[
  ["Date", "timeStampToDate"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGF0ZShzZWxmLmFic29sdXRlVGltZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Date_1(_absoluteTime_1(_self));
  }, ["self"]),
], [
  ["DateAndTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGF0ZUFuZFRpbWUoc2VsZi5hYnNvbHV0ZVRpbWUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _DateAndTime_1(_absoluteTime_1(_self));
  }, ["self"]),
], [
  ["TimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["dateAndTimeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGF0ZUFuZFRpbWUoc2VsZikuZGF0ZUFuZFRpbWVTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dateAndTimeString_1(_DateAndTime_1(_self));
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "aTimeStamp", "aFunction/2"],
  "eyA6c2VsZiA6YVRpbWVTdGFtcCA6YUZ1bmN0aW9uLzIgfAoJCWFUaW1lU3RhbXAuaXNUaW1lU3RhbXAgJiB7CgkJCWFGdW5jdGlvbihzZWxmLmFic29sdXRlVGltZSwgYVRpbWVTdGFtcC5hYnNvbHV0ZVRpbWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aTimeStamp, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aTimeStamp, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isTimeStamp_1(_aTimeStamp),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(
          _absoluteTime_1(_self),
          _absoluteTime_1(_aTimeStamp),
        );
      }, []),
    );
  }, ["self", "aTimeStamp", "aFunction/2"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "aTimeStamp"],
  "eyA6c2VsZiA6YVRpbWVTdGFtcCB8CgkJaXNMZXNzT24oc2VsZiwgYVRpbWVTdGFtcCwgYWJzb2x1dGVUaW1lLzEpCgl9",
  sl.annotateFunction(function (_self, _aTimeStamp) {
    /* Statements */
    return _isLessOn_3(_self, _aTimeStamp, _absoluteTime_1);
  }, ["self", "aTimeStamp"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVGltZVN0YW1wKHNlbGYuYWJzb2x1dGVUaW1lICsgb3BlcmFuZC5pblNlY29uZHMpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _TimeStamp_1(
      _plusSign_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
  }, ["self", "operand"]),
], [
  ["round"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5hYnNvbHV0ZVRpbWUgOj0gc2VsZi5hYnNvbHV0ZVRpbWUucm91bmQob3BlcmFuZC5pblNlY29uZHMpOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    _absoluteTimeMutateInPlace_2(
      _self,
      _round_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
    return _self;
  }, ["self", "operand"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVGltZVN0YW1wKHNlbGYuYWJzb2x1dGVUaW1lIC0gb3BlcmFuZC5pblNlY29uZHMpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _TimeStamp_1(
      _hyphenMinus_2(_absoluteTime_1(_self), _inSeconds_1(_operand)),
    );
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["System"], "TimeStamp", [[
  ["now"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZVN0YW1wKHNlbGYuYWJzb2x1dGVUaW1lKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_absoluteTime_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "TimeStamp", [[
  ["TimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkVGltZVN0YW1wKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedTimeStamp_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer"], "TimeStamp", [[
  ["TimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJVGltZVN0YW1wKEZsb2F0KHNlbGYpKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_Float_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "TimeStamp", [[
  ["TimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KFRpbWVTdGFtcC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _TimeStamp_1);
  }, ["self"]),
], [
  ["absoluteTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFic29sdXRlVGltZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _absoluteTime_1);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "TimeStamp", [[
  ["parseTimeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURhdGVBbmRUaW1lLlRpbWVTdGFtcAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _TimeStamp_1(_parseDateAndTime_1(_self));
  }, ["self"]),
]]);
