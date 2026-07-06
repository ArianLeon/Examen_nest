import { Test, TestingModule } from '@nestjs/testing';
import { ProductosProveedoresController } from './productos-proveedores.controller';
import { ProductosProveedoresService } from './productos-proveedores.service';

describe('ProductosProveedoresController', () => {
  let controller: ProductosProveedoresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosProveedoresController],
      providers: [ProductosProveedoresService],
    }).compile();

    controller = module.get<ProductosProveedoresController>(ProductosProveedoresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
