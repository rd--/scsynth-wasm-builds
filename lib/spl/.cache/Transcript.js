_declareType_6("TranscriptEntry", false, "Transcript", ["@Object"], [
  "category",
  "message",
  "time",
], null);
_declareMethodList_3(["TranscriptEntry"], "Transcript", []);
_declareMethodList_3(["String"], "Transcript", [[
  ["TranscriptEntry"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJbmV3VHJhbnNjcmlwdEVudHJ5KCkuaW5pdGlhbGl6ZVNsb3RzKHNlbGYsIG1lc3NhZ2UsIHN5c3RlbS5hYnNvbHV0ZVRpbWUpCgl9",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _initializeSlots_4(
      _newTranscriptEntry_0(),
      _self,
      _message,
      _absoluteTime_1(_system),
    );
  }, ["self", "message"]),
]]);
_declareType_6(
  "Transcript",
  false,
  "Transcript",
  ["@Object"],
  ["entries"],
  null,
);
_declareMethodList_3(["Transcript"], "Transcript", [[
  ["addError"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5lbnRyaWVzLmFkZCEoVHJhbnNjcmlwdEVudHJ5KCdlcnJvcicsIG1lc3NhZ2UpKTsKCQlzeXN0ZW0uY29uc29sZUVycm9yKG1lc3NhZ2UpCgl9",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    _addInPlace_2(_entries_1(_self), _TranscriptEntry_2("error", _message));
    return _consoleError_2(_system, _message);
  }, ["self", "message"]),
], [
  ["addNotification"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5lbnRyaWVzLmFkZCEoVHJhbnNjcmlwdEVudHJ5KCdub3RpZmljYXRpb24nLCBtZXNzYWdlKSk7CgkJc3lzdGVtLmNvbnNvbGVOb3RpZmljYXRpb24obWVzc2FnZSkKCX0=",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    _addInPlace_2(
      _entries_1(_self),
      _TranscriptEntry_2("notification", _message),
    );
    return _consoleNotification_2(_system, _message);
  }, ["self", "message"]),
], [
  ["addWarning"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5lbnRyaWVzLmFkZCEoVHJhbnNjcmlwdEVudHJ5KCd3YXJuaW5nJywgbWVzc2FnZSkpOwoJCXN5c3RlbS5jb25zb2xlV2FybmluZyhtZXNzYWdlKQoJfQ==",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    _addInPlace_2(_entries_1(_self), _TranscriptEntry_2("warning", _message));
    return _consoleWarning_2(_system, _message);
  }, ["self", "message"]),
], [
  ["collateEntries"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbnRyaWVzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCShlYWNoLmNhdGVnb3J5ID0gJ25vdGlmaWNhdGlvbicpLmlmIHsKCQkJCWVhY2gubWVzc2FnZQoJCQl9IHsKCQkJCWVhY2guY2F0ZWdvcnkgKysgJzogJyArKyBlYWNoLm1lc3NhZ2UKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _entries_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_category_1(_each), "notification"),
          sl.annotateFunction(function () {
            /* Statements */
            return _message_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2(
              _plusSignPlusSign_2(_category_1(_each), ": "),
              _message_1(_each),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["errorMessages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXNzYWdlcygnZXJyb3InKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _messages_2(_self, "error");
  }, ["self"]),
], [
  ["messages"],
  ["self", "category"],
  "eyA6c2VsZiA6Y2F0ZWdvcnkgfAoJCXNlbGYuZW50cmllcy5zZWxlY3RUaGVuQ29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5jYXRlZ29yeSA9IGNhdGVnb3J5CgkJfSB7IDplYWNoIHwKCQkJZWFjaC5tZXNzYWdlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _category) {
    /* Statements */
    return _selectThenCollect_3(
      _entries_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_category_1(_each), _category);
      }, ["each"]),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _message_1(_each);
      }, ["each"]),
    );
  }, ["self", "category"]),
], [
  ["notificationMessages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXNzYWdlcygnbm90aWZpY2F0aW9uJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _messages_2(_self, "notification");
  }, ["self"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmNvbnNvbGVDbGVhcjsKCQlzZWxmLmVudHJpZXMucmVtb3ZlQWxsIQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _consoleClear_1(_system);
    return _removeAllInPlace_1(_entries_1(_self));
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbnRyaWVzLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_entries_1(_self));
  }, ["self"]),
], [
  ["warningMessages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXNzYWdlcygnd2FybmluZycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _messages_2(_self, "warning");
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Transcript", [[
  ["Transcript"],
  [],
  "ewoJCW5ld1RyYW5zY3JpcHQoKS5pbml0aWFsaXplU2xvdHMoW10pCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeSlots_2(_newTranscript_0(), []);
  }, []),
]]);
_declareMethodList_3(["System"], "Transcript", [[
  ["printLine", "postLine"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi50cmFuc2NyaXB0LmFkZE5vdGlmaWNhdGlvbihhU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _addNotification_2(_transcript_1(_self), _aString);
  }, ["self", "aString"]),
], [
  ["transcript"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3RyYW5zY3JpcHQnKSB7CgkJCVRyYW5zY3JpcHQoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "transcript",
      sl.annotateFunction(function () {
        /* Statements */
        return _Transcript_0();
      }, []),
    );
  }, ["self"]),
]]);
