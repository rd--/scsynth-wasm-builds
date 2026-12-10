_declareType_6("Benchmark", false, "Benchmark", ["@Object"], [
  "name",
  "verification",
  "benchmark",
], null);
_declareMethodList_3(["Benchmark"], "Benchmark", [[
  ["run"],
  ["self", "parameter"],
  "eyA6c2VsZiA6cGFyYW1ldGVyIHwKCQlsZXQgW2VsYXBzZWRUaW1lLCBhbnN3ZXJdID0gewoJCQlsZXQgZi8xID0gc2VsZi5iZW5jaG1hcms7CgkJCWYocGFyYW1ldGVyKQoJCX0udGltaW5nOwoJCVsKCQkJc2VsZi5uYW1lLAoJCQknOiBQYXJhbWV0ZXIgPSAnLCBwYXJhbWV0ZXIsCgkJCScsIFZlcmlmaWVkID0gJywgYW5zd2VyID0gc2VsZi52ZXJpZmljYXRpb25bcGFyYW1ldGVyXSwKCQkJJywgRWxhcHNlZCBUaW1lID0gJywgZWxhcHNlZFRpbWUKCQldLnN0cmluZ0pvaW4ucHJpbnRMaW5lCgl9",
  sl.annotateFunction(function (_self, _parameter) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(
      _timing_1(sl.annotateFunction(function () {
        /* Statements */
        let _f_1 = _benchmark_1(_self);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _f_1(_parameter);
      }, [])),
      2n,
    );
    let _elapsedTime = _at_2(__SplVar1, 1n);
    let _answer = _at_2(__SplVar1, 2n);
    return _printLine_1(
      _stringJoin_1([
        _name_1(_self),
        ": Parameter = ",
        _parameter,
        ", Verified = ",
        _equalsSign_2(_answer, _at_2(_verification_1(_self), _parameter)),
        ", Elapsed Time = ",
        _elapsedTime,
      ]),
    );
  }, ["self", "parameter"]),
]]);
_declareMethodList_3(["String"], "Benchmark", [[
  ["Benchmark"],
  ["self", "verification", "benchmark/1"],
  "eyA6c2VsZiA6dmVyaWZpY2F0aW9uIDpiZW5jaG1hcmsvMSB8CgkJbmV3QmVuY2htYXJrKCkuaW5pdGlhbGl6ZVNsb3RzKHNlbGYsIHZlcmlmaWNhdGlvbiwgYmVuY2htYXJrLzEpCgl9",
  sl.annotateFunction(function (_self, _verification, _benchmark_1) {
    sl.splArityCheck(
      _benchmark_1,
      1,
      "Function definition: _self, _verification, _benchmark_1",
    ); /* Statements */
    return _initializeSlots_4(
      _newBenchmark_0(),
      _self,
      _verification,
      _benchmark_1,
    );
  }, ["self", "verification", "benchmark/1"]),
]]);
