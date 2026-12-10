_declareMethodList_3(["System"], "FileSystem", [[
  ["directoryExists"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJewoJCQlzZWxmLmZpbGVJbmZvcm1hdGlvbihhU3RyaW5nKS5hdCgnaXNEaXJlY3RvcnknKQoJCX0uaWZFcnJvciB7IDp1bnVzZWRFcnJvciB8CgkJCWZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _ifError_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_fileInformation_2(_self, _aString), "isDirectory");
      }, []),
      sl.annotateFunction(function (_unusedError) {
        /* Statements */
        return false;
      }, ["unusedError"]),
    );
  }, ["self", "aString"]),
], [
  ["fileExists"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJewoJCQlzZWxmLmZpbGVJbmZvcm1hdGlvbihhU3RyaW5nKS5hdCgnaXNGaWxlJykKCQl9LmlmRXJyb3IgeyA6dW51c2VkRXJyb3IgfAoJCQlmYWxzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _ifError_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_fileInformation_2(_self, _aString), "isFile");
      }, []),
      sl.annotateFunction(function (_unusedError) {
        /* Statements */
        return false;
      }, ["unusedError"]),
    );
  }, ["self", "aString"]),
], [
  ["fileInformation"],
  ["unused", "aString"],
  "eyA6dW51c2VkIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LmZpbGVJbmZvcm1hdGlvblN5bmMoX2FTdHJpbmcpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _aString) {
    /* Primitive */
    return host.fileInformationSync(_aString);
  }, ["unused", "aString"]),
], [
  ["makeDirectory"],
  ["unused", "fileName", "allowRecursive", "fileMode"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6YWxsb3dSZWN1cnNpdmUgOmZpbGVNb2RlIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0Lm1ha2VEaXJlY3RvcnlTeW5jKF9maWxlTmFtZSwgX2FsbG93UmVjdXJzaXZlLCBfZmlsZU1vZGUpOwoJCT4KCX0=",
  sl.annotateFunction(
    function (_unused, _fileName, _allowRecursive, _fileMode) {
      /* Primitive */
      return host.makeDirectorySync(_fileName, _allowRecursive, _fileMode);
    },
    ["unused", "fileName", "allowRecursive", "fileMode"],
  ),
], [
  ["modificationTime"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC5tb2RpZmljYXRpb25UaW1lU3luYyhfZmlsZU5hbWUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _fileName) {
    /* Primitive */
    return host.modificationTimeSync(_fileName);
  }, ["unused", "fileName"]),
], [
  ["readBinaryFile"],
  ["unused", "aString"],
  "eyA6dW51c2VkIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LnJlYWRCaW5hcnlGaWxlU3luYyhfYVN0cmluZyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused, _aString) {
    /* Primitive */
    return host.readBinaryFileSync(_aString);
  }, ["unused", "aString"]),
], [
  ["readDirectory"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC5yZWFkRGlyZWN0b3J5U3luYyhfZmlsZU5hbWUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _fileName) {
    /* Primitive */
    return host.readDirectorySync(_fileName);
  }, ["unused", "fileName"]),
], [
  ["readDirectoryAsync"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC5yZWFkRGlyZWN0b3J5QXN5bmMoX2ZpbGVOYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _fileName) {
    /* Primitive */
    return host.readDirectoryAsync(_fileName);
  }, ["unused", "fileName"]),
], [
  ["readDirectoryFileNames"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5yZWFkRGlyZWN0b3J5KGFTdHJpbmcpLnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsnaXNGaWxlJ10KCQl9LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCVthU3RyaW5nLCBlYWNoWyduYW1lJ11dLnBhdGhKb2luCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _collect_2(
      _select_2(
        _readDirectory_2(_self, _aString),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _at_2(_each, "isFile");
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _pathJoin_1([_aString, _at_2(_each, "name")]);
      }, ["each"]),
    );
  }, ["self", "aString"]),
], [
  ["readDirectoryFileNamesAsync"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5yZWFkRGlyZWN0b3J5QXN5bmMoYVN0cmluZykudGhlbiB7IDplbnRyaWVzIHwKCQkJZW50cmllcy5zZWxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoWydpc0ZpbGUnXQoJCQl9LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlbYVN0cmluZywgZWFjaFsnbmFtZSddXS5wYXRoSm9pbgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _then_2(
      _readDirectoryAsync_2(_self, _aString),
      sl.annotateFunction(function (_entries) {
        /* Statements */
        return _collect_2(
          _select_2(
            _entries,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _at_2(_each, "isFile");
            }, ["each"]),
          ),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _pathJoin_1([_aString, _at_2(_each, "name")]);
          }, ["each"]),
        );
      }, ["entries"]),
    );
  }, ["self", "aString"]),
], [
  ["readTextFile"],
  ["unused", "aString"],
  "eyA6dW51c2VkIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LnJlYWRUZXh0RmlsZVN5bmMoX2FTdHJpbmcpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _aString) {
    /* Primitive */
    return host.readTextFileSync(_aString);
  }, ["unused", "aString"]),
], [
  ["readTextFileList"],
  ["unused", "aList"],
  "eyA6dW51c2VkIDphTGlzdCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC5yZWFkVGV4dEZpbGVBcnJheVN5bmMoX2FMaXN0KTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _aList) {
    /* Primitive */
    return host.readTextFileArraySync(_aList);
  }, ["unused", "aList"]),
], [
  ["removeDirectory"],
  ["unused", "fileName", "recursive"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6cmVjdXJzaXZlIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LnJlbW92ZURpcmVjdG9yeVN5bmMoX2ZpbGVOYW1lLCBfcmVjdXJzaXZlKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _fileName, _recursive) {
    /* Primitive */
    return host.removeDirectorySync(_fileName, _recursive);
  }, ["unused", "fileName", "recursive"]),
], [
  ["removeFile"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC5yZW1vdmVGaWxlU3luYyhfZmlsZU5hbWUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _fileName) {
    /* Primitive */
    return host.removeFileSync(_fileName);
  }, ["unused", "fileName"]),
], [
  ["temporaryFileName"],
  ["unused", "prefix", "suffix"],
  "eyA6dW51c2VkIDpwcmVmaXggOnN1ZmZpeCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC5tYWtlVGVtcG9yYXJ5RmlsZVN5bmMoX3ByZWZpeCwgX3N1ZmZpeCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused, _prefix, _suffix) {
    /* Primitive */
    return host.makeTemporaryFileSync(_prefix, _suffix);
  }, ["unused", "prefix", "suffix"]),
], [
  ["writeBinaryFile"],
  ["unused", "fileName", "aByteArray"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6YUJ5dGVBcnJheSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC53cml0ZUJpbmFyeUZpbGVTeW5jKF9maWxlTmFtZSwgX2FCeXRlQXJyYXkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _fileName, _aByteArray) {
    /* Primitive */
    return host.writeBinaryFileSync(_fileName, _aByteArray);
  }, ["unused", "fileName", "aByteArray"]),
], [
  ["writeTextFile"],
  ["unused", "fileName", "aString"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaG9zdC53cml0ZVRleHRGaWxlU3luYyhfZmlsZU5hbWUsIF9hU3RyaW5nKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _fileName, _aString) {
    /* Primitive */
    return host.writeTextFileSync(_fileName, _aString);
  }, ["unused", "fileName", "aString"]),
]]);
