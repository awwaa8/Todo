// 현재 파일이 위치한 패키지 경로 선언
package com.example.demo.repository;

// Todo 엔티티 클래스 가져오기
import com.example.demo.entity.Todo;

// JpaRepository : DB 기본 기능(조회, 저장, 삭제 등)을 자동으로 제공하는 인터페이스
import org.springframework.data.jpa.repository.JpaRepository;

// JpaRepository<Todo, Long>
// Todo : 어떤 엔티티를 다룰지
// Long : 기본키(id)의 타입
public interface TodoRepository extends JpaRepository<Todo, Long> {
    // 기본 CRUD 기능은 JpaRepository가 자동으로 제공
    // findAll()   : 전체 조회
    // save()      : 저장 및 수정
    // deleteById(): 삭제
    // findById()  : 단건 조회
}